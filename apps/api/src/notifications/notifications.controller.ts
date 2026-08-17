import { Controller, Get, Patch, UseGuards, Req } from '@nestjs/common';
import { NotificationsService } from './notifications.service';
import { AuthGuard } from '@nestjs/passport';
import { TenantGuard } from '../common/guards/tenant.guard';
import { TenantContext } from '../common/decorators/tenant.decorator';
import type { TenantContextData } from '../common/decorators/tenant.decorator';

@UseGuards(AuthGuard('jwt'), TenantGuard)
@Controller('workspace/:orgSlug/notifications')
export class NotificationsController {
  constructor(private readonly notificationsService: NotificationsService) {}

  @Get()
  getNotifications(@TenantContext() tenant: TenantContextData, @Req() req: any) {
    return this.notificationsService.getNotifications(tenant, req.user.sub);
  }

  @Patch('mark-read')
  markAsRead(@TenantContext() tenant: TenantContextData, @Req() req: any) {
    return this.notificationsService.markAllAsRead(tenant, req.user.sub);
  }
}
