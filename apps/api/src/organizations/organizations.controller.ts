import { Controller, Get, Post, Param, Body, UseGuards, Req } from '@nestjs/common';
import { OrganizationsService } from './organizations.service';
import { AuthGuard } from '@nestjs/passport';
import { CreateOrganizationDto } from './dto/create-organization.dto';

@Controller('organizations')
export class OrganizationsController {
  constructor(private readonly orgService: OrganizationsService) {}

  @Get('check-slug/:slug')
  async checkSlug(@Param('slug') slug: string) {
    const isAvailable = await this.orgService.checkSlugAvailability(slug);
    return { available: isAvailable };
  }

  @UseGuards(AuthGuard('jwt'))
  @Post()
  async createOrganization(@Req() req: any, @Body() body: CreateOrganizationDto) {
    return this.orgService.createOrganization(req.user.userId, body);
  }
}
