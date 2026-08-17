import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { BullModule } from '@nestjs/bullmq';
import { AutomationService } from './automation.service';
import { AutomationController } from './automation.controller';
import { AutomationQueue } from './automation.queue';
import { AutomationProcessor } from './automation.processor';
import { AutomationRule, AutomationRuleSchema } from './schemas/automation-rule.schema';
import { OrganizationsModule } from '../organizations/organizations.module';
import { ProjectsModule } from '../projects/projects.module';
import { TasksModule } from '../tasks/tasks.module';
import { NotificationsModule } from '../notifications/notifications.module';
import { ChatModule } from '../chat/chat.module';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: AutomationRule.name, schema: AutomationRuleSchema }]),
    BullModule.registerQueue({
      name: 'automation-events',
    }),
    OrganizationsModule,
    ProjectsModule,
    TasksModule,
    NotificationsModule,
    ChatModule,
  ],
  controllers: [AutomationController],
  providers: [AutomationService, AutomationQueue, AutomationProcessor],
  exports: [AutomationQueue],
})
export class AutomationModule {}
