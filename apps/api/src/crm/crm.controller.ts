import { Controller, Get, Post, Patch, Body, Param, Query, UseGuards } from '@nestjs/common';
import { CrmService } from './crm.service';
import { AuthGuard } from '@nestjs/passport';
import { TenantGuard } from '../common/guards/tenant.guard';
import { TenantContext } from '../common/decorators/tenant.decorator';
import type { TenantContextData } from '../common/decorators/tenant.decorator';

@UseGuards(AuthGuard('jwt'), TenantGuard)
@Controller('workspace/:orgSlug/crm')
export class CrmController {
  constructor(private readonly crmService: CrmService) {}

  @Get('deals')
  getDeals(
    @Query('stage') stage: string,
    @TenantContext() tenant: TenantContextData
  ) {
    return this.crmService.findAllDeals(tenant, stage);
  }

  @Post('deals')
  createDeal(
    @Body() createDealDto: any,
    @TenantContext() tenant: TenantContextData
  ) {
    return this.crmService.createDeal(tenant, createDealDto);
  }

  @Patch('deals/:id')
  updateDeal(
    @Param('id') id: string,
    @Body() updateDealDto: any,
    @TenantContext() tenant: TenantContextData
  ) {
    return this.crmService.updateDeal(tenant, id, updateDealDto);
  }

  @Get('customers')
  getCustomers(
    @Query('search') search: string,
    @Query('status') status: string,
    @TenantContext() tenant: TenantContextData
  ) {
    return this.crmService.findAllCustomers(tenant, search, status);
  }

  @Post('customers')
  createCustomer(
    @Body() createCustomerDto: any,
    @TenantContext() tenant: TenantContextData
  ) {
    return this.crmService.createCustomer(tenant, createCustomerDto);
  }
}
