import { CanActivate, ExecutionContext, Injectable, UnauthorizedException, ForbiddenException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { TenantMember, TenantMemberDocument } from '../../organizations/schemas/tenant-member.schema';
import { Organization, OrganizationDocument } from '../../organizations/schemas/organization.schema';

@Injectable()
export class TenantGuard implements CanActivate {
  constructor(
    @InjectModel(TenantMember.name) private tenantMemberModel: Model<TenantMemberDocument>,
    @InjectModel(Organization.name) private orgModel: Model<OrganizationDocument>,
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest();
    const user = request.user; // populated by AuthGuard('jwt')

    if (!user) {
      throw new UnauthorizedException('Authentication required');
    }

    // 1. Extract tenant identifier
    let orgSlugOrId = request.headers['x-tenant-slug'] || request.headers['x-tenant-id'];
    
    if (!orgSlugOrId && request.params && request.params.orgSlug) {
      orgSlugOrId = request.params.orgSlug;
    }

    if (!orgSlugOrId) {
      throw new ForbiddenException('Tenant identifier is missing in request headers or params');
    }

    // 2. Find Organization
    let organization = await this.orgModel.findOne({ slug: orgSlugOrId });
    if (!organization) {
      // Maybe it was an ID instead of a slug
      if (orgSlugOrId.length === 24) {
        organization = await this.orgModel.findById(orgSlugOrId);
      }
    }

    if (!organization) {
      throw new ForbiddenException('Workspace not found');
    }

    // 3. Verify Membership
    const membership = await this.tenantMemberModel.findOne({
      userId: user.userId as any, // Matches jwt payload payload.sub
      organizationId: organization._id as any,
    });

    if (!membership) {
      throw new ForbiddenException('You do not have access to this workspace');
    }

    // 4. Inject Context
    request.tenantContext = {
      user,
      organization,
      role: membership.role,
    };

    return true;
  }
}
