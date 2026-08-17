import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { TasksService } from './tasks.service';
import { TasksController } from './tasks.controller';
import { Task, TaskSchema } from './schemas/task.schema';
import { OrganizationsModule } from '../organizations/organizations.module';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: Task.name, schema: TaskSchema }]),
    OrganizationsModule, // Provides TenantMemberModel and OrganizationModel for TenantGuard
  ],
  controllers: [TasksController],
  providers: [TasksService],
  exports: [MongooseModule, TasksService],
})
export class TasksModule {}
