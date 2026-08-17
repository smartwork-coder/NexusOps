import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Schema as MongooseSchema } from 'mongoose';
import { Organization } from '../../organizations/schemas/organization.schema';

export type CustomerDocument = Customer & Document;

export enum CustomerStatus {
  ACTIVE_LEAD = 'ACTIVE_LEAD',
  CUSTOMER = 'CUSTOMER',
  CHURNED = 'CHURNED',
}

export enum CustomerHealthScore {
  HEALTHY = 'HEALTHY',
  AT_RISK = 'AT_RISK',
  CRITICAL = 'CRITICAL',
}

@Schema({ timestamps: true })
export class Customer {
  @Prop({ type: MongooseSchema.Types.ObjectId, ref: 'Organization', required: true, index: true })
  organizationId: Organization | MongooseSchema.Types.ObjectId;

  @Prop()
  name: string;

  @Prop()
  company: string;

  @Prop()
  email: string;

  @Prop()
  phone: string;

  @Prop({ type: Number, default: 0 })
  totalSpend: number;

  @Prop({ type: String, enum: CustomerStatus, default: CustomerStatus.ACTIVE_LEAD })
  status: CustomerStatus;

  @Prop({ type: String, enum: CustomerHealthScore })
  healthScore: CustomerHealthScore;

  @Prop({ type: Date })
  lastContactedAt: Date;
}

export const CustomerSchema = SchemaFactory.createForClass(Customer);
