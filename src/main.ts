import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { Logger, ValidationPipe } from '@nestjs/common';
import { envs } from './config/envs';
import { MicroserviceOptions, Transport } from '@nestjs/microservices';

async function bootstrap() {
  // const app = await NestFactory.create(AppModule);

  const logger = new Logger(`Users-Main`);

  if (process.env.NODE_ENV !== 'production') {
    const app = await NestFactory.create(AppModule);

    app.connectMicroservice<MicroserviceOptions>({
      transport: Transport.NATS,
      options: {
        servers: envs.natsServers,
        queue: 'users-service',
      },
    });

    app.useGlobalPipes(
      new ValidationPipe({
        whitelist: true,
        forbidNonWhitelisted: true,
      }),
    );

    await app.startAllMicroservices();
    await app.listen(envs.port);

    logger.log(`Microservice running on port ${envs.port}`);
  } else {
    logger.log(`Nats server running on ${envs.natsServers}`);

    const app = await NestFactory.create(AppModule);

    app.connectMicroservice<MicroserviceOptions>({
      transport: Transport.NATS,
      options: {
        servers: envs.natsServers,
        queue: 'users-service',
      },
    });

    app.useGlobalPipes(
      new ValidationPipe({
        whitelist: true,
        forbidNonWhitelisted: true,
      }),
    );

    await app.startAllMicroservices();
    await app.listen(9090);

    logger.log(`NATS microservice running | Metrics available on port 9090`);
  }
}
bootstrap();
