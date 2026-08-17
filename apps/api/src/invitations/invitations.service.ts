import { Injectable, Logger } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, ClientSession } from 'mongoose';
import { Invitation, InvitationDocument, InvitationStatus } from './schemas/invitation.schema';
import { MailService } from '../mail/mail.service';
import * as crypto from 'crypto';

@Injectable()
export class InvitationsService {
  private readonly logger = new Logger(InvitationsService.name);

  constructor(
    @InjectModel(Invitation.name) private invitationModel: Model<InvitationDocument>,
    private mailService: MailService,
  ) {}

  async createInvitations(
    organizationId: any,
    organizationName: string,
    inviterId: any,
    emails: string[],
    session?: ClientSession,
  ): Promise<InvitationDocument[]> {
    if (!emails || emails.length === 0) return [];

    const invitations: InvitationDocument[] = [];

    for (const email of emails) {
      // Check for existing pending invites to prevent duplicates
      const existing = await this.invitationModel
        .findOne({ organizationId, email, status: InvitationStatus.PENDING })
        .session(session ?? null)
        .exec();

      if (existing) {
        this.logger.debug(`Invitation to ${email} for org ${organizationId} already exists. Skipping.`);
        continue;
      }

      const token = crypto.randomBytes(32).toString('hex');
      const expiresAt = new Date();
      expiresAt.setDate(expiresAt.getDate() + 7); // 7 days from now

      const invite = new this.invitationModel({
        organizationId,
        email,
        inviterId,
        token,
        expiresAt,
      });

      const savedInvite = await invite.save({ session });
      invitations.push(savedInvite);
    }

    // Dispatch emails (Note: we don't await this so it doesn't block the transaction)
    // In a fully robust system, this might be sent to a BullMQ queue
    this.dispatchInvitationEmails(invitations, organizationName).catch(err => {
      this.logger.error('Failed to dispatch invitation emails asynchronously', err);
    });

    return invitations;
  }

  private async dispatchInvitationEmails(invitations: InvitationDocument[], orgName: string) {
    for (const invite of invitations) {
      const inviteUrl = `${process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'}/invite?token=${invite.token}`;
      
      await this.mailService.sendMail({
        to: invite.email,
        subject: `You have been invited to join ${orgName} on NexusOps`,
        text: `You have been invited to join ${orgName}. Click here to accept: ${inviteUrl}`,
        html: `
          <div style="font-family: Arial, sans-serif; color: #333;">
            <h2>Join ${orgName} on NexusOps</h2>
            <p>You have been invited to collaborate in a new workspace.</p>
            <a href="${inviteUrl}" style="display:inline-block; padding: 10px 20px; background-color: #4f46e5; color: #fff; text-decoration: none; border-radius: 5px;">Accept Invitation</a>
            <p style="margin-top: 20px; font-size: 12px; color: #666;">If you didn't expect this invitation, you can ignore this email.</p>
          </div>
        `,
      });
    }
  }
}
