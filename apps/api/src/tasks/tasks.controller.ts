import { Controller, Post, Patch, Body, Param, UseGuards } from '@nestjs/common';
import { TasksService } from './tasks.service';
import { AuthGuard } from '@nestjs/passport';
import { TenantGuard } from '../common/guards/tenant.guard';
import { TenantContext } from '../common/decorators/tenant.decorator';
import type { TenantContextData } from '../common/decorators/tenant.decorator';

@UseGuards(AuthGuard('jwt'), TenantGuard)
@Controller('workspace/:orgSlug/tasks')
export class TasksController {
  constructor(private readonly tasksService: TasksService) {}

  @Post()
  create(
    @Body() createTaskDto: any,
    @TenantContext() tenant: TenantContextData,
  ) {
    return this.tasksService.create(tenant, createTaskDto);
  }

  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body() updateTaskDto: any,
    @TenantContext() tenant: TenantContextData,
  ) {
    return this.tasksService.update(tenant, id, updateTaskDto);
  }
}
