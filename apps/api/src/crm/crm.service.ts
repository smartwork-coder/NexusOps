import { Injectable, NotFoundException, Logger } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Deal, DealDocument, DealStage } from './schemas/deal.schema';
import { Customer, CustomerDocument } from './schemas/customer.schema';
import { TenantContextData } from '../common/decorators/tenant.decorator';
import { AutomationQueue } from '../automation/automation.queue';

@Injectable()
export class CrmService {
  private readonly logger = new Logger(CrmService.name);

  constructor(
    @InjectModel(Deal.name) private dealModel: Model<DealDocument>,
    @InjectModel(Customer.name) private customerModel: Model<CustomerDocument>,
    private readonly automationQueue: AutomationQueue,
  ) {}

  async findAllDeals(tenant: TenantContextData, stage?: string) {
    const filter: any = { organizationId: tenant.organization._id as any };
    if (stage) filter.stage = stage;
    return this.dealModel.find(filter).exec();
  }

  async createDeal(tenant: TenantContextData, createDealDto: any) {
    const newDeal = new this.dealModel({
      ...createDealDto,
      organizationId: tenant.organization._id,
    });
    return newDeal.save();
  }

  async updateDeal(tenant: TenantContextData, id: string, updateDealDto: any) {
    const existingDeal = await this.dealModel.findOne({
      _id: id as any,
      organizationId: tenant.organization._id as any,
    });

    if (!existingDeal) {
      throw new NotFoundException('Deal not found');
    }

    const previousStage = existingDeal.stage;
    
    // Apply updates
    Object.assign(existingDeal, updateDealDto);
    const updatedDeal = await existingDeal.save();

    // Event Hook Preparation (Deal Won Trigger)
    if (updateDealDto.stage === DealStage.WON && previousStage !== DealStage.WON) {
      this.logger.log(`[Automation Trigger] Deal ${updatedDeal.title} marked as WON ($${updatedDeal.value}) for Org ${tenant.organization.slug}`);
      await this.automationQueue.dispatchDomainEvent('DEAL_WON', {
        organizationId: updatedDeal.organizationId,
        dealId: updatedDeal._id,
        title: updatedDeal.title,
        company: updatedDeal.company,
        value: updatedDeal.value,
      });
    }

    return updatedDeal;
  }

  async findAllCustomers(tenant: TenantContextData, search?: string, status?: string) {
    const filter: any = { organizationId: tenant.organization._id as any };
    if (status) filter.status = status;
    if (search) {
      filter.$or = [
        { name: { $regex: search, $options: 'i' } },
        { company: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } },
      ];
    }
    return this.customerModel.find(filter).exec(); // add pagination later if needed
  }

  async createCustomer(tenant: TenantContextData, createCustomerDto: any) {
    const newCustomer = new this.customerModel({
      ...createCustomerDto,
      organizationId: tenant.organization._id,
    });
    return newCustomer.save();
  }
}
