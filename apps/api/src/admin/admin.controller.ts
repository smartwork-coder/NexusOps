import { Controller, Post, Get, Patch, Body, Param, Query, UseGuards } from '@nestjs/common';
import { AdminService } from './admin.service';
import { AuthGuard } from '@nestjs/passport';
import { SuperadminGuard } from '../common/guards/superadmin.guard';

@Controller('admin')
export class AdminController {
  constructor(private readonly adminService: AdminService) {}

  @Post('leads')
  async createLead(
    @Body() body: {
      firstName: string;
      lastName: string;
      workEmail: string;
      companyName: string;
      teamSize: string;
      message?: string;
      source: string;
    }
  ) {
    return this.adminService.createLead(body);
  }

  @UseGuards(AuthGuard('jwt'), SuperadminGuard)
  @Get('leads')
  async getLeads(@Query('page') page: string = '1', @Query('limit') limit: string = '20') {
    return this.adminService.getLeads(parseInt(page), parseInt(limit));
  }

  @UseGuards(AuthGuard('jwt'), SuperadminGuard)
  @Patch('leads/:id/status')
  async updateLeadStatus(
    @Param('id') id: string,
    @Body() body: { status: string; adminNotes?: string }
  ) {
    return this.adminService.updateLeadStatus(id, body.status, body.adminNotes);
  }
}
