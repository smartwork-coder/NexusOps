import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Schema as MongooseSchema } from 'mongoose';
import { User } from '../../users/schemas/user.schema';
import { Organization } from './organization.schema';

export type TenantMemberDocument = TenantMember & Document;

export enum TenantRole {
  OWNER = 'OWNER',
  ADMIN = 'ADMIN',
  MEMBER = 'MEMBER',
  VIEWER = 'VIEWER',
}

@Schema({ timestamps: true })
export class TenantMember {
  @Prop({ type: MongooseSchema.Types.ObjectId, ref: 'Organization', required: true })
  organizationId: Organization | MongooseSchema.Types.ObjectId;

  @Prop({ type: MongooseSchema.Types.ObjectId, ref: 'User', required: true })
  userId: User | MongooseSchema.Types.ObjectId;

  @Prop({ type: String, enum: TenantRole, default: TenantRole.MEMBER })
  role: TenantRole;

  @Prop({ default: Date.now })
  joinedAt: Date;
}

export const TenantMemberSchema = SchemaFactory.createForClass(TenantMember);

// Compound Index: { organizationId: 1, userId: 1 } (unique)
TenantMemberSchema.index({ organizationId: 1, userId: 1 }, { unique: true });
