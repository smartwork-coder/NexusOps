import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Schema as MongooseSchema } from 'mongoose';
import { Organization } from '../../organizations/schemas/organization.schema';

export type AutomationRuleDocument = AutomationRule & Document;

@Schema({ timestamps: true })
export class AutomationRule {
  @Prop({ type: MongooseSchema.Types.ObjectId, ref: 'Organization', required: true, index: true })
  organizationId: Organization | MongooseSchema.Types.ObjectId;

  @Prop({ required: true })
  name: string;

  @Prop({ required: true })
  trigger: string; // DEAL_WON, TASK_COMPLETED, MEMBER_INVITED

  @Prop({ type: [{ field: String, operator: String, value: MongooseSchema.Types.Mixed }], default: [] })
  conditions: { field: string; operator: string; value: any }[];

  @Prop({ type: [{ actionType: String, config: { type: MongooseSchema.Types.Mixed } }], required: true })
  actions: { actionType: string; config: Record<string, any> }[];

  @Prop({ type: Boolean, default: true })
  isActive: boolean;

  @Prop({ type: Number, default: 0 })
  executionCount: number;

  @Prop({ type: Date })
  lastRunAt?: Date;
}

export const AutomationRuleSchema = SchemaFactory.createForClass(AutomationRule);
