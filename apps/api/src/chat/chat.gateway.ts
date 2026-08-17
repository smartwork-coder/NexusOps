import {
  WebSocketGateway,
  WebSocketServer,
  SubscribeMessage,
  OnGatewayConnection,
  OnGatewayDisconnect,
  ConnectedSocket,
  MessageBody,
} from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
import { ChatService } from './chat.service';
import { RedisService } from '../redis/redis.service';
import { JwtService } from '@nestjs/jwt';

@WebSocketGateway({ cors: { origin: '*' } })
export class ChatGateway implements OnGatewayConnection, OnGatewayDisconnect {
  @WebSocketServer()
  server: Server;

  constructor(
    private readonly chatService: ChatService,
    private readonly redisService: RedisService,
    private readonly jwtService: JwtService,
  ) {}

  async handleConnection(client: Socket) {
    try {
      const token = client.handshake.auth.token || client.handshake.headers['authorization']?.replace('Bearer ', '');
      if (!token) throw new Error('No token provided');

      const payload = this.jwtService.verify(token);
      client.data.user = payload; // { sub: userId, email: ... }
      
      const orgId = client.handshake.headers['x-tenant-id'] || client.handshake.query.tenantId;
      if (!orgId) throw new Error('No tenant ID provided');
      client.data.orgId = orgId;

      // Store presence in Redis
      await this.redisService.getClient().sadd(`org:${orgId}:online`, payload.sub);
      
      client.join(`org_${orgId}`);

      // Broadcast presence update
      this.broadcastPresence(orgId as string);
    } catch (error) {
      client.disconnect();
    }
  }

  async handleDisconnect(client: Socket) {
    const user = client.data.user;
    const orgId = client.data.orgId;
    
    if (user && orgId) {
      // Remove from Redis presence
      await this.redisService.getClient().srem(`org:${orgId}:online`, user.sub);
      this.broadcastPresence(orgId);
    }
  }

  @SubscribeMessage('chat:join_channel')
  async handleJoinChannel(@ConnectedSocket() client: Socket, @MessageBody() data: { channelId: string }) {
    client.join(`channel_${data.channelId}`);
  }

  @SubscribeMessage('chat:send_message')
  async handleSendMessage(@ConnectedSocket() client: Socket, @MessageBody() data: { channelId: string, content: string }) {
    const { user, orgId } = client.data;
    const message = await this.chatService.saveMessage(orgId, data.channelId, user.sub, data.content);
    
    this.server.to(`channel_${data.channelId}`).emit('chat:new_message', message);
  }

  @SubscribeMessage('chat:typing')
  handleTyping(@ConnectedSocket() client: Socket, @MessageBody() data: { channelId: string, isTyping: boolean }) {
    const { user } = client.data;
    client.to(`channel_${data.channelId}`).emit('chat:user_typing', {
      userId: user.sub,
      channelId: data.channelId,
      isTyping: data.isTyping
    });
  }

  @SubscribeMessage('presence:get_online_users')
  async handleGetOnlineUsers(@ConnectedSocket() client: Socket) {
    const { orgId } = client.data;
    this.broadcastPresence(orgId);
  }

  private async broadcastPresence(orgId: string) {
    const onlineUsers = await this.redisService.getClient().smembers(`org:${orgId}:online`);
    this.server.to(`org_${orgId}`).emit('presence:online_users', onlineUsers);
  }
}
