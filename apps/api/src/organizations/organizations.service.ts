import { Injectable, BadRequestException, InternalServerErrorException } from '@nestjs/common';
import { InjectModel, InjectConnection } from '@nestjs/mongoose';
import { Model, Connection } from 'mongoose';
import { Organization, OrganizationDocument, OrganizationArchetype } from './schemas/organization.schema';
import { TenantMember, TenantMemberDocument, TenantRole } from './schemas/tenant-member.schema';
import { Team, TeamDocument } from '../teams/schemas/team.schema';
import { CreateOrganizationDto } from './dto/create-organization.dto';
import { InvitationsService } from '../invitations/invitations.service';

const archetypeTemplates = {
  [OrganizationArchetype.ENGINEERING]: {
    teams: [{ name: 'Engineering', slug: 'engineering' }],
  },
  [OrganizationArchetype.SALES]: {
    teams: [{ name: 'Sales', slug: 'sales' }],
  },
  [OrganizationArchetype.PRODUCT_OPERATIONS]: {
    teams: [
      { name: 'Product', slug: 'product' },
      { name: 'Operations', slug: 'operations' },
    ],
  },
  [OrganizationArchetype.FULL_SUITE]: {
    teams: [
      { name: 'Engineering', slug: 'engineering' },
      { name: 'Sales', slug: 'sales' },
      { name: 'Product', slug: 'product' },
      { name: 'Operations', slug: 'operations' },
    ],
  },
};

@Injectable()
export class OrganizationsService {
  constructor(
    @InjectModel(Organization.name) private orgModel: Model<OrganizationDocument>,
    @InjectModel(TenantMember.name) private tenantMemberModel: Model<TenantMemberDocument>,
    @InjectModel(Team.name) private teamModel: Model<TeamDocument>,
    @InjectConnection() private connection: Connection,
    private invitationsService: InvitationsService,
  ) {}

  async checkSlugAvailability(slug: string): Promise<boolean> {
    const existingOrg = await this.orgModel.findOne({ slug }).exec();
    return !existingOrg;
  }

  async createOrganization(userId: string, dto: CreateOrganizationDto) {
    const session = await this.connection.startSession();
    session.startTransaction();
    
    try {
      const isAvailable = await this.checkSlugAvailability(dto.slug);
      if (!isAvailable) {
        throw new BadRequestException('Workspace URL is already taken');
      }

      // Create Organization
      const org = new this.orgModel({
        name: dto.name,
        slug: dto.slug,
        ownerId: userId,
        plan: dto.plan,
        archetype: dto.archetype,
      });
      const savedOrg = await org.save({ session });

      // Create TenantMember (Owner)
      const member = new this.tenantMemberModel({
        organizationId: savedOrg._id,
        userId,
        role: TenantRole.OWNER,
      });
      await member.save({ session });

      // Provision Archetype Default Teams
      if (dto.archetype && archetypeTemplates[dto.archetype]) {
        const template = archetypeTemplates[dto.archetype];
        for (const teamTpl of template.teams) {
          const team = new this.teamModel({
            organizationId: savedOrg._id,
            name: teamTpl.name,
            slug: teamTpl.slug,
            memberIds: [userId], // add owner to team
          });
          await team.save({ session });
        }
      }

      // Create Invitations
      if (dto.invitedEmails && dto.invitedEmails.length > 0) {
        await this.invitationsService.createInvitations(
          savedOrg._id,
          savedOrg.name,
          userId,
          dto.invitedEmails,
          session
        );
      }

      // TODO: Create Subscription records here when Subscription model is added

      await session.commitTransaction();
      
      return {
        id: savedOrg._id,
        name: savedOrg.name,
        slug: savedOrg.slug,
        archetype: savedOrg.archetype,
      };
    } catch (error) {
      await session.abortTransaction();
      throw error;
    } finally {
      session.endSession();
    }
  }
}
