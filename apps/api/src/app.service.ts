import { Injectable } from '@nestjs/common';
import * as os from 'os';

@Injectable()
export class AppService {
  getHello() {
    return {
      status: 'online',
      message: 'NexusOps Public API is running successfully! 🚀',
      timestamp: new Date().toISOString()
    };
  }

  getServerStatus() {
    const memoryUsage = process.memoryUsage();
    return {
      status: 'online',
      timestamp: new Date().toISOString(),
      system: {
        processUptimeSeconds: Math.floor(process.uptime()),
        osUptimeSeconds: Math.floor(os.uptime()),
        platform: os.platform(),
        architecture: os.arch(),
        nodeVersion: process.version,
        cpuCores: os.cpus().length,
        loadAverage: os.loadavg(),
      },
      memory: {
        rss: `${(memoryUsage.rss / 1024 / 1024).toFixed(2)} MB`,
        heapTotal: `${(memoryUsage.heapTotal / 1024 / 1024).toFixed(2)} MB`,
        heapUsed: `${(memoryUsage.heapUsed / 1024 / 1024).toFixed(2)} MB`,
      }
    };
  }
}
