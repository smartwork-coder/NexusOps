import { Injectable, UnauthorizedException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { JwtService } from '@nestjs/jwt';
import { OAuth2Client } from 'google-auth-library';
import { ConfigService } from '@nestjs/config';
import axios from 'axios';
import { User, UserDocument } from '../users/schemas/user.schema';
import { Organization, OrganizationDocument } from '../organizations/schemas/organization.schema';
import { TenantMember, TenantMemberDocument, TenantRole } from '../organizations/schemas/tenant-member.schema';

@Injectable()
export class AuthService {
  private googleClient: OAuth2Client;

  constructor(
    @InjectModel(User.name) private userModel: Model<UserDocument>,
    @InjectModel(Organization.name) private orgModel: Model<OrganizationDocument>,
    @InjectModel(TenantMember.name) private tenantMemberModel: Model<TenantMemberDocument>,
    private jwtService: JwtService,
    private configService: ConfigService,
  ) {
    this.googleClient = new OAuth2Client(this.configService.get('GOOGLE_CLIENT_ID'));
  }

  async verifyGoogleToken(accessToken: string) {
    try {
      const response = await axios.get('https://www.googleapis.com/oauth2/v3/userinfo', {
        headers: { Authorization: `Bearer ${accessToken}` },
      });
      const payload = response.data;
      if (!payload) throw new UnauthorizedException('Invalid Google token');

      const { email, name, picture, sub: googleId } = payload;
      if (!email) throw new UnauthorizedException('Email is missing from Google profile');
      return this.reconcileUser({ email, name, avatar: picture, googleId });
    } catch (error) {
      throw new UnauthorizedException('Google authentication failed');
    }
  }

  async verifyGithubToken(code: string) {
    try {
      const tokenResponse = await axios.post(
        'https://github.com/login/oauth/access_token',
        {
          client_id: this.configService.get('GITHUB_CLIENT_ID'),
          client_secret: this.configService.get('GITHUB_CLIENT_SECRET'),
          code,
        },
        {
          headers: { Accept: 'application/json' },
        }
      );

      const accessToken = tokenResponse.data.access_token;
      if (!accessToken) throw new UnauthorizedException('Failed to obtain GitHub access token');

      const userResponse = await axios.get('https://api.github.com/user', {
        headers: { Authorization: `Bearer ${accessToken}` },
      });
      const profile = userResponse.data;

      const emailResponse = await axios.get('https://api.github.com/user/emails', {
        headers: { Authorization: `Bearer ${accessToken}` },
      });
      
      const primaryEmailObj = emailResponse.data.find((e: any) => e.primary) || emailResponse.data[0];
      if (!primaryEmailObj || !primaryEmailObj.email) {
        throw new UnauthorizedException('Email is missing from GitHub profile');
      }

      return this.reconcileUser({
        email: primaryEmailObj.email,
        name: profile.name || profile.login,
        avatar: profile.avatar_url,
        githubId: profile.id.toString(),
      });
    } catch (error) {
      throw new UnauthorizedException('GitHub authentication failed');
    }
  }

  private async reconcileUser(profile: { email: string; name?: string; avatar?: string; googleId?: string; githubId?: string }) {
    let user = await this.userModel.findOne({ email: profile.email });

    let isNewUser = false;
    if (!user) {
      user = new this.userModel({
        email: profile.email,
        name: profile.name,
        avatar: profile.avatar,
        googleId: profile.googleId,
        githubId: profile.githubId,
      });
      await user.save();
      isNewUser = true;
    } else {
      let changed = false;
      if (profile.googleId && !user.googleId) {
        user.googleId = profile.googleId;
        changed = true;
      }
      if (profile.githubId && !user.githubId) {
        user.githubId = profile.githubId;
        changed = true;
      }
      if (changed) {
        await user.save();
      }
    }

    if (isNewUser) {
      // Auto-provision a default organization
      const orgName = `${user.name || 'User'}'s Workspace`;
      const slug = orgName.toLowerCase().replace(/[^a-z0-9]/g, '-') + '-' + Date.now();
      
      const newOrg = new this.orgModel({
        name: orgName,
        slug,
        ownerId: user._id,
      });
      await newOrg.save();

      const membership = new this.tenantMemberModel({
        organizationId: newOrg._id,
        userId: user._id,
        role: TenantRole.OWNER,
      });
      await membership.save();
    }

    const payload = { sub: user._id, email: user.email };
    const accessToken = this.jwtService.sign(payload);

    return {
      token: accessToken,
      user,
    };
  }

  async getMyOrganizations(userId: string) {
    const memberships = await this.tenantMemberModel.find({ userId: userId as any }).populate('organizationId').exec();
    return memberships.map(m => m.organizationId);
  }
}
