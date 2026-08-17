import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { Organization, OrganizationSchema } from './schemas/organization.schema';
import { TenantMember, TenantMemberSchema } from './schemas/tenant-member.schema';
import { Team, TeamSchema } from '../teams/schemas/team.schema';
import { OrganizationsService } from './organizations.service';
import { OrganizationsController } from './organizations.controller';
import { InvitationsModule } from '../invitations/invitations.module';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: Organization.name, schema: OrganizationSchema },
      { name: TenantMember.name, schema: TenantMemberSchema },
      { name: Team.name, schema: TeamSchema },
    ]),
    InvitationsModule,
  ],
  controllers: [OrganizationsController],
  providers: [OrganizationsService],
  exports: [MongooseModule, OrganizationsService],
})
export class OrganizationsModule {}
