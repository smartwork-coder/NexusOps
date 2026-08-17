import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Project, ProjectDocument } from './schemas/project.schema';
import { Task, TaskDocument } from '../tasks/schemas/task.schema';
import { TenantContextData } from '../common/decorators/tenant.decorator';

@Injectable()
export class ProjectsService {
  constructor(
    @InjectModel(Project.name) private projectModel: Model<ProjectDocument>,
    @InjectModel(Task.name) private taskModel: Model<TaskDocument>,
  ) {}

  async findAll(tenant: TenantContextData) {
    return this.projectModel.find({ organizationId: tenant.organization._id }).exec();
  }

  async createProject(tenant: TenantContextData, createProjectDto: any) {
    const newProject = new this.projectModel({
      ...createProjectDto,
      organizationId: tenant.organization._id as any,
    });
    return newProject.save();
  }

  async findTasks(tenant: TenantContextData, projectId: string) {
    const project = await this.projectModel.findOne({
      _id: projectId,
      organizationId: tenant.organization._id,
    });
    
    if (!project) {
      throw new NotFoundException('Project not found');
    }

    return this.taskModel.find({
      projectId: project._id as any,
      organizationId: tenant.organization._id as any,
    }).exec();
  }
}
