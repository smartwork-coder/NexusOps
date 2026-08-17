import { Injectable, Logger, InternalServerErrorException } from '@nestjs/common';
import * as nodemailer from 'nodemailer';

export interface SendMailOptions {
  to: string;
  subject: string;
  html: string;
  text?: string;
}

@Injectable()
export class MailService {
  private readonly logger = new Logger(MailService.name);
  private transporter: nodemailer.Transporter;

  constructor() {
    if (process.env.SMTP_PASS && process.env.SUPERADMIN_EMAIL) {
      this.transporter = nodemailer.createTransport({
        service: 'gmail',
        auth: {
          user: process.env.SUPERADMIN_EMAIL,
          pass: process.env.SMTP_PASS,
        },
      });
    } else {
      this.logger.warn('SMTP credentials not provided. MailService will log emails instead of sending.');
    }
  }

  async sendMail(options: SendMailOptions): Promise<void> {
    const from = process.env.SMTP_FROM || '"NexusOps" <noreply@nexusops.io>';
    
    if (this.transporter) {
      try {
        await this.transporter.sendMail({
          from,
          ...options,
        });
        this.logger.log(`Email sent to ${options.to}`);
      } catch (error) {
        this.logger.error(`Failed to send email to ${options.to}: ${error.message}`, error.stack);
        throw new InternalServerErrorException('Failed to send email');
      }
    } else {
      this.logger.log(`[MAIL MOCK] To: ${options.to}, Subject: ${options.subject}`);
      this.logger.debug(`[MAIL MOCK CONTENT]: ${options.html}`);
    }
  }
}
