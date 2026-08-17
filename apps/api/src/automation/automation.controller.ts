import { Controller, Get, Post, Body, Param, Patch, UseGuards } from '@nestjs/common';
import { AutomationService } from './automation.service';
import { AuthGuard } from '@nestjs/passport';
import { TenantGuard } from '../common/guards/tenant.guard';
import { TenantContext } from '../common/decorators/tenant.decorator';
import type { TenantContextData } from '../common/decorators/tenant.decorator';

@UseGuards(AuthGuard('jwt'), TenantGuard)
@Controller('workspace/:orgSlug/automations')
export class AutomationController {
  constructor(private readonly automationService: AutomationService) {}

  @Get()
  getRules(@TenantContext() tenant: TenantContextData) {
    return this.automationService.findAllRules(tenant);
  }

  @Post()
  createRule(
    @Body() createRuleDto: any,
    @TenantContext() tenant: TenantContextData
  ) {
    return this.automationService.createRule(tenant, createRuleDto);
  }

  @Patch(':id/toggle')
  toggleRule(
    @Param('id') id: string,
    @Body('isActive') isActive: boolean,
    @TenantContext() tenant: TenantContextData
  ) {
    return this.automationService.toggleRule(tenant, id, isActive);
  }
}
