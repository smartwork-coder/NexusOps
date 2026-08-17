import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type LeadDocument = Lead & Document;

@Schema({ timestamps: true })
export class Lead {
  @Prop({ required: true })
  firstName: string;

  @Prop({ required: true })
  lastName: string;

  @Prop({ required: true, index: true })
  workEmail: string;

  @Prop({ required: true })
  companyName: string;

  @Prop({ required: true, enum: ['1-10', '11-50', '51-200', '200+'] })
  teamSize: string;

  @Prop({ default: '' })
  message?: string;

  @Prop({ default: 'CONTACT_SALES', enum: ['REQUEST_DEMO', 'CONTACT_SALES', 'GET_IN_TOUCH'] })
  source: string;

  @Prop({ default: 'NEW', enum: ['NEW', 'CONTACTED', 'QUALIFIED', 'CONVERTED', 'CLOSED'] })
  status: string;

  @Prop()
  adminNotes?: string;
}

export const LeadSchema = SchemaFactory.createForClass(Lead);
