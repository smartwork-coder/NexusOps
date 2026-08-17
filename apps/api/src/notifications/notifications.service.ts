import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Notification, NotificationDocument } from './schemas/notification.schema';
import { TenantContextData } from '../common/decorators/tenant.decorator';

@Injectable()
export class NotificationsService {
  constructor(
    @InjectModel(Notification.name) private notificationModel: Model<NotificationDocument>,
  ) {}

  async createNotification(organizationId: string, userId: string, title: string, message: string, type: string, link?: string) {
    const notification = new this.notificationModel({
      organizationId: organizationId as any,
      userId: userId as any,
      title,
      message,
      type,
      link,
    });
    return notification.save();
  }

  async getNotifications(tenant: TenantContextData, userId: string) {
    return this.notificationModel.find({
      organizationId: tenant.organization._id as any,
      userId: userId as any,
    })
      .sort({ createdAt: -1 })
      .limit(50)
      .exec();
  }

  async markAllAsRead(tenant: TenantContextData, userId: string) {
    return this.notificationModel.updateMany(
      {
        organizationId: tenant.organization._id as any,
        userId: userId as any,
        isRead: false,
      },
      { isRead: true }
    ).exec();
  }
}
