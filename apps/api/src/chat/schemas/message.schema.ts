import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Schema as MongooseSchema } from 'mongoose';
import { Organization } from '../../organizations/schemas/organization.schema';
import { Channel } from './channel.schema';
import { User } from '../../users/schemas/user.schema';

export type MessageDocument = Message & Document;

@Schema({ timestamps: true })
export class Message {
  @Prop({ type: MongooseSchema.Types.ObjectId, ref: 'Organization', required: true, index: true })
  organizationId: Organization | MongooseSchema.Types.ObjectId;

  @Prop({ type: MongooseSchema.Types.ObjectId, ref: 'Channel', required: true, index: true })
  channelId: Channel | MongooseSchema.Types.ObjectId;

  @Prop({ type: MongooseSchema.Types.ObjectId, ref: 'User', required: true })
  senderId: User | MongooseSchema.Types.ObjectId;

  @Prop({ required: true })
  content: string;

  @Prop({ type: [{ name: String, url: String, type: { type: String } }], default: [] })
  attachments: { name: string; url: string; type: string }[];

  @Prop({ type: [{ emoji: String, userIds: [{ type: MongooseSchema.Types.ObjectId, ref: 'User' }] }], default: [] })
  reactions: { emoji: string; userIds: (User | MongooseSchema.Types.ObjectId)[] }[];
}

export const MessageSchema = SchemaFactory.createForClass(Message);
