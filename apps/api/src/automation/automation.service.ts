import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { AutomationRule, AutomationRuleDocument } from './schemas/automation-rule.schema';
import { TenantContextData } from '../common/decorators/tenant.decorator';

@Injectable()
export class AutomationService {
  constructor(
    @InjectModel(AutomationRule.name) private automationRuleModel: Model<AutomationRuleDocument>,
  ) {}

  async findAllRules(tenant: TenantContextData) {
    return this.automationRuleModel.find({
      organizationId: tenant.organization._id as any,
    }).exec();
  }

  async createRule(tenant: TenantContextData, createRuleDto: any) {
    const newRule = new this.automationRuleModel({
      ...createRuleDto,
      organizationId: tenant.organization._id as any,
    });
    return newRule.save();
  }

  async toggleRule(tenant: TenantContextData, id: string, isActive: boolean) {
    return this.automationRuleModel.findOneAndUpdate(
      { _id: id as any, organizationId: tenant.organization._id as any },
      { isActive },
      { new: true }
    ).exec();
  }
}
