import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Task, TaskDocument } from './schemas/task.schema';
import { TenantContextData } from '../common/decorators/tenant.decorator';

@Injectable()
export class TasksService {
  constructor(
    @InjectModel(Task.name) private taskModel: Model<TaskDocument>,
  ) {}

  async create(tenant: TenantContextData, createTaskDto: any) {
    const createdTask = new this.taskModel({
      ...createTaskDto,
      organizationId: tenant.organization._id,
    });
    return createdTask.save();
  }

  async update(tenant: TenantContextData, id: string, updateTaskDto: any) {
    const updatedTask = await this.taskModel.findOneAndUpdate(
      { _id: id as any, organizationId: tenant.organization._id as any },
      { $set: updateTaskDto },
      { new: true }
    ).exec();

    if (!updatedTask) {
      throw new NotFoundException('Task not found');
    }

    return updatedTask;
  }
}
