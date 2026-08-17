import {
  WebSocketGateway,
  WebSocketServer,
  OnGatewayConnection,
  OnGatewayDisconnect,
} from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
import { UseGuards } from '@nestjs/common';

@WebSocketGateway({
  cors: {
    origin: '*',
  },
})
export class AdminGateway implements OnGatewayConnection, OnGatewayDisconnect {
  @WebSocketServer()
  server: Server;

  handleConnection(client: Socket) {
    // In a real application, you'd verify the JWT here and only let superadmins join this room
    client.join('superadmin_room');
  }

  handleDisconnect(client: Socket) {
    client.leave('superadmin_room');
  }

  notifyNewLead(lead: any) {
    this.server.to('superadmin_room').emit('admin:new_lead', lead);
  }
}
