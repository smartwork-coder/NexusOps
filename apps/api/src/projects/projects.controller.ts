import { Controller, Get, Param, UseGuards } from '@nestjs/common';
import { ProjectsService } from './projects.service';
import { AuthGuard } from '@nestjs/passport';
import { TenantGuard } from '../common/guards/tenant.guard';
import { TenantContext } from '../common/decorators/tenant.decorator';
import type { TenantContextData } from '../common/decorators/tenant.decorator';

@UseGuards(AuthGuard('jwt'), TenantGuard)
@Controller('workspace/:orgSlug/projects')
export class ProjectsController {
  constructor(private readonly projectsService: ProjectsService) {}

  @Get()
  findAll(@TenantContext() tenant: TenantContextData) {
    return this.projectsService.findAll(tenant);
  }

  @Get(':id/tasks')
  findTasks(
    @Param('id') id: string,
    @TenantContext() tenant: TenantContextData,
  ) {
    return this.projectsService.findTasks(tenant, id);
  }
}
