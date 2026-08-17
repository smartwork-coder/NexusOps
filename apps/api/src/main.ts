import * as dns from 'dns';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { RedisIoAdapter } from './chat/redis-io.adapter';

dns.setServers(['8.8.8.8', '8.8.4.4', '1.1.1.1']);

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  
  app.setGlobalPrefix('api');
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      transform: true,
    }),
  );

  const corsOptions = {
    origin: ['http://localhost:3000', 'https://nexusops-410.vercel.app'],
    credentials: true,
  };
  app.enableCors(corsOptions);

  const redisIoAdapter = new RedisIoAdapter(app);
  await redisIoAdapter.connectToRedis(process.env.REDIS_URL || 'redis://localhost:6379');
  app.useWebSocketAdapter(redisIoAdapter);

  const httpAdapter = app.getHttpAdapter();
  httpAdapter.get('/', (req: any, res: any) => {
    res.send({
      status: 'online',
      message: 'NexusOps WebSocket API is running successfully! 🚀',
      timestamp: new Date().toISOString(),
    });
  });

  await app.listen(process.env.PORT ?? 3001); 
}
bootstrap();
