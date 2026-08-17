import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { CrmService } from './crm.service';
import { CrmController } from './crm.controller';
import { Deal, DealSchema } from './schemas/deal.schema';
import { Customer, CustomerSchema } from './schemas/customer.schema';
import { OrganizationsModule } from '../organizations/organizations.module';
import { AutomationModule } from '../automation/automation.module';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: Deal.name, schema: DealSchema },
      { name: Customer.name, schema: CustomerSchema },
    ]),
    OrganizationsModule, // Provides TenantMemberModel and OrganizationModel for TenantGuard
    AutomationModule,
  ],
  controllers: [CrmController],
  providers: [CrmService],
  exports: [MongooseModule],
})
export class CrmModule {}
