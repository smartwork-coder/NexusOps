import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Channel, ChannelDocument } from './schemas/channel.schema';
import { Message, MessageDocument } from './schemas/message.schema';
import { TenantContextData } from '../common/decorators/tenant.decorator';

@Injectable()
export class ChatService {
  constructor(
    @InjectModel(Channel.name) private channelModel: Model<ChannelDocument>,
    @InjectModel(Message.name) private messageModel: Model<MessageDocument>,
  ) {}

  async findAllChannels(tenant: TenantContextData) {
    return this.channelModel.find({
      organizationId: tenant.organization._id as any,
    }).exec();
  }

  async createChannel(tenant: TenantContextData, createChannelDto: any) {
    const newChannel = new this.channelModel({
      ...createChannelDto,
      organizationId: tenant.organization._id as any,
    });
    return newChannel.save();
  }

  async findMessages(tenant: TenantContextData, channelId: string, limit = 50) {
    return this.messageModel.find({
      channelId: channelId as any,
      organizationId: tenant.organization._id as any,
    })
      .sort({ createdAt: -1 })
      .limit(limit)
      .populate('senderId', 'name email avatar')
      .exec();
  }

  async saveMessage(organizationId: string, channelId: string, senderId: string, content: string) {
    const message = new this.messageModel({
      organizationId: organizationId as any,
      channelId: channelId as any,
      senderId: senderId as any,
      content,
    });
    return message.save();
  }
}
