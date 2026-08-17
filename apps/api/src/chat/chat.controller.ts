import { Controller, Get, Post, Body, Param, UseGuards } from '@nestjs/common';
import { ChatService } from './chat.service';
import { AuthGuard } from '@nestjs/passport';
import { TenantGuard } from '../common/guards/tenant.guard';
import { TenantContext } from '../common/decorators/tenant.decorator';
import type { TenantContextData } from '../common/decorators/tenant.decorator';

@UseGuards(AuthGuard('jwt'), TenantGuard)
@Controller('workspace/:orgSlug/chat')
export class ChatController {
  constructor(private readonly chatService: ChatService) {}

  @Get('channels')
  getChannels(@TenantContext() tenant: TenantContextData) {
    return this.chatService.findAllChannels(tenant);
  }

  @Post('channels')
  createChannel(
    @Body() createChannelDto: any,
    @TenantContext() tenant: TenantContextData
  ) {
    return this.chatService.createChannel(tenant, createChannelDto);
  }

  @Get('channels/:channelId/messages')
  getMessages(
    @Param('channelId') channelId: string,
    @TenantContext() tenant: TenantContextData
  ) {
    return this.chatService.findMessages(tenant, channelId);
  }
}
