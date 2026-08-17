import { Processor, WorkerHost } from '@nestjs/bullmq';
import { Job } from 'bullmq';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { AutomationRule, AutomationRuleDocument } from './schemas/automation-rule.schema';
import { ProjectsService } from '../projects/projects.service';
import { TasksService } from '../tasks/tasks.service';
import { NotificationsService } from '../notifications/notifications.service';
import { ChatGateway } from '../chat/chat.gateway';

@Processor('automation-events')
export class AutomationProcessor extends WorkerHost {
  constructor(
    @InjectModel(AutomationRule.name) private automationRuleModel: Model<AutomationRuleDocument>,
    private readonly projectsService: ProjectsService,
    private readonly tasksService: TasksService,
    private readonly notificationsService: NotificationsService,
    private readonly chatGateway: ChatGateway,
  ) {
    super();
  }

  async process(job: Job<any, any, string>): Promise<any> {
    const { name: eventName, data } = job;
    
    // 1. Find active rules for this tenant and trigger
    const rules = await this.automationRuleModel.find({
      organizationId: data.organizationId,
      trigger: eventName,
      isActive: true,
    });

    for (const rule of rules) {
      if (eventName === 'DEAL_WON') {
        await this.handleDealWon(rule, data);
      }
      
      // Update execution count
      rule.executionCount += 1;
      rule.lastRunAt = new Date();
      await rule.save();
    }
  }

  private async handleDealWon(rule: AutomationRuleDocument, data: any) {
    // Action 1: Provision Project
    const project = await this.projectsService.createProject(
      { organization: { _id: data.organizationId } } as any,
      {
        name: `Onboarding: ${data.company}`,
        key: data.company.substring(0, 3).toUpperCase() + 'ONB',
        description: `Automated onboarding project for ${data.title}`,
      }
    );

    // Action 2: Create Default Tasks
    const defaultTasks = ['Kickoff Meeting', 'Contract Sign-off', 'Architecture Review'];
    for (const taskTitle of defaultTasks) {
      await this.tasksService.create(
        { organization: { _id: data.organizationId } } as any,
        {
          title: taskTitle,
          projectId: project._id as any,
          status: 'TODO',
          priority: 'HIGH',
        }
      );
    }

    // Action 3: Notify Team & Chat
    // In a real app we'd look up the deal owner, here we just broadcast
    this.chatGateway.server.to(`org_${data.organizationId}`).emit('notification:new', {
      title: 'Deal Won! Project Provisioned',
      message: `${data.company} onboarding project has been created.`,
      type: 'AUTOMATION',
    });
  }
}
