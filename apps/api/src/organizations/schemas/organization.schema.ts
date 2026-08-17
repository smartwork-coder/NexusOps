import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Schema as MongooseSchema } from 'mongoose';
import { User } from '../../users/schemas/user.schema';

export type OrganizationDocument = Organization & Document;

export enum OrganizationArchetype {
  ENGINEERING = 'engineering',
  SALES = 'sales',
  PRODUCT_OPERATIONS = 'product_operations',
  FULL_SUITE = 'full_suite',
}

@Schema({ timestamps: true })
export class Organization {
  @Prop({ required: true })
  name: string;

  @Prop({ required: true, unique: true, index: true })
  slug: string;

  @Prop({ type: MongooseSchema.Types.ObjectId, ref: 'User' })
  ownerId: User | MongooseSchema.Types.ObjectId;

  @Prop({ type: MongooseSchema.Types.Mixed, default: {} })
  settings: Record<string, any>;

  @Prop({ type: String, enum: OrganizationArchetype })
  archetype?: OrganizationArchetype;

  @Prop({ default: 'STARTER', enum: ['STARTER', 'GROWTH', 'ENTERPRISE', 'ENTERPRISE_TRIAL'] })
  plan: string;

  @Prop()
  createdAt: Date;
}

export const OrganizationSchema = SchemaFactory.createForClass(Organization);
