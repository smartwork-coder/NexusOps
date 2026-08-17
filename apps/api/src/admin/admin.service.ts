import { Injectable, Logger } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { ConfigService } from '@nestjs/config';
import * as nodemailer from 'nodemailer';
import { Lead, LeadDocument } from './schemas/lead.schema';
import { AdminGateway } from './admin.gateway';

@Injectable()
export class AdminService {
  private readonly logger = new Logger(AdminService.name);
  private transporter: nodemailer.Transporter | null = null;

  constructor(
    @InjectModel(Lead.name) private leadModel: Model<LeadDocument>,
    private adminGateway: AdminGateway,
    private configService: ConfigService,
  ) {
    this.initMailer();
  }

  private initMailer() {
    const host = this.configService.get<string>('SMTP_HOST');
    const port = this.configService.get<number>('SMTP_PORT');
    const user = this.configService.get<string>('SMTP_USER');
    const pass = this.configService.get<string>('SMTP_PASS');

    if (host && port && user && pass) {
      this.transporter = nodemailer.createTransport({
        host,
        port,
        secure: port === 465,
        auth: {
          user,
          pass,
        },
      });
      this.logger.log('SMTP configured successfully.');
    } else {
      this.logger.warn('SMTP configuration missing. Emails will be logged to console instead.');
    }
  }

  async createLead(leadData: Partial<Lead>) {
    const newLead = new this.leadModel(leadData);
    const savedLead = await newLead.save();

    // Dispatch realtime websocket event
    this.adminGateway.notifyNewLead(savedLead);

    // Send Email Notification
    this.sendLeadEmail(savedLead);

    return savedLead;
  }

  private async sendLeadEmail(lead: LeadDocument) {
    const from = this.configService.get<string>('SMTP_FROM') || '"NexusOps Admin" <admin@nexusops.com>';
    const to = 'smartworksetup.biz@gmail.com';
    const subject = `New Lead: ${lead.source} from ${lead.firstName} ${lead.lastName}`;
    const text = `
You have a new lead!

Name: ${lead.firstName} ${lead.lastName}
Email: ${lead.workEmail}
Company: ${lead.companyName}
Team Size: ${lead.teamSize}
Source: ${lead.source}

Message:
${lead.message || 'No message provided.'}

View details in the superadmin portal.
    `;

    if (this.transporter) {
      try {
        await this.transporter.sendMail({
          from,
          to,
          subject,
          text,
        });
        this.logger.log(`Email notification sent for lead ${lead._id}`);
      } catch (error) {
        this.logger.error(`Failed to send email for lead ${lead._id}`, error);
      }
    } else {
      this.logger.log(`
================ NEW LEAD EMAIL ================
To: ${to}
Subject: ${subject}
${text}
================================================
      `);
    }
  }

  async getLeads(page: number = 1, limit: number = 20) {
    const skip = (page - 1) * limit;
    const [leads, total] = await Promise.all([
      this.leadModel.find().sort({ createdAt: -1 }).skip(skip).limit(limit).exec(),
      this.leadModel.countDocuments(),
    ]);

    return {
      data: leads,
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    };
  }

  async updateLeadStatus(id: string, status: string, adminNotes?: string) {
    const updateData: any = { status };
    if (adminNotes !== undefined) {
      updateData.adminNotes = adminNotes;
    }

    return this.leadModel.findByIdAndUpdate(id, updateData, { new: true }).exec();
  }
}
