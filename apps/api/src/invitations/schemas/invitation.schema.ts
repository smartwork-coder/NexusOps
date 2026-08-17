import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Schema as MongooseSchema } from 'mongoose';
import { Organization } from '../../organizations/schemas/organization.schema';
import { User } from '../../users/schemas/user.schema';

export type InvitationDocument = Invitation & Document;

export enum InvitationStatus {
  PENDING = 'PENDING',
  ACCEPTED = 'ACCEPTED',
  REVOKED = 'REVOKED',
  EXPIRED = 'EXPIRED',
}

@Schema({ timestamps: true })
export class Invitation {
  @Prop({ type: MongooseSchema.Types.ObjectId, ref: 'Organization', required: true })
  organizationId: Organization | MongooseSchema.Types.ObjectId;

  @Prop({ required: true })
  email: string;

  @Prop({ type: MongooseSchema.Types.ObjectId, ref: 'User' })
  inviterId: User | MongooseSchema.Types.ObjectId;

  @Prop({ type: String, enum: InvitationStatus, default: InvitationStatus.PENDING })
  status: InvitationStatus;

  @Prop()
  token: string;

  @Prop()
  expiresAt: Date;
}

export const InvitationSchema = SchemaFactory.createForClass(Invitation);
