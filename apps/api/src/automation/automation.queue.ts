import { Injectable } from '@nestjs/common';
import { InjectQueue } from '@nestjs/bullmq';
import { Queue } from 'bullmq';

@Injectable()
export class AutomationQueue {
  constructor(@InjectQueue('automation-events') private automationEventsQueue: Queue) {}

  async dispatchDomainEvent(eventName: string, payload: any) {
    await this.automationEventsQueue.add(eventName, payload);
  }
}
