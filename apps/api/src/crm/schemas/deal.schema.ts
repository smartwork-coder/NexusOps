import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Schema as MongooseSchema } from 'mongoose';
import { Organization } from '../../organizations/schemas/organization.schema';
import { User } from '../../users/schemas/user.schema';

export type DealDocument = Deal & Document;

export enum DealStage {
  LEAD = 'LEAD',
  QUALIFIED = 'QUALIFIED',
  PROPOSAL = 'PROPOSAL',
  NEGOTIATION = 'NEGOTIATION',
  WON = 'WON',
  LOST = 'LOST',
}

@Schema({ timestamps: true })
export class Deal {
  @Prop({ type: MongooseSchema.Types.ObjectId, ref: 'Organization', required: true, index: true })
  organizationId: Organization | MongooseSchema.Types.ObjectId;

  @Prop({ required: true })
  title: string;

  @Prop()
  company: string;

  @Prop({ type: Number, default: 0 })
  value: number;

  @Prop({ type: String, enum: DealStage, default: DealStage.LEAD })
  stage: DealStage;

  @Prop({ type: Number, min: 0, max: 100, default: 0 })
  probability: number;

  @Prop({ type: Date })
  expectedCloseDate: Date;

  @Prop()
  contactName: string;

  @Prop()
  contactEmail: string;

  @Prop({ type: MongooseSchema.Types.ObjectId, ref: 'User' })
  assignedToId: User | MongooseSchema.Types.ObjectId;
}

export const DealSchema = SchemaFactory.createForClass(Deal);
