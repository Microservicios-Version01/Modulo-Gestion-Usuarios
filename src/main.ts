import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { Logger, ValidationPipe } from '@nestjs/common';
import { envs } from './config/envs';
import { MicroserviceOptions, Transport } from '@nestjs/microservices';

async function bootstrap() {

  // const app = await NestFactory.create(AppModule);

  const logger = new Logger(`Products-Main`);

  if (process.env.NODE_ENV !== 'production'){

    const app = await NestFactory.create(AppModule);

    app.connectMicroservice<MicroserviceOptions>({
      transport: Transport.NATS,
      options : {
        server: envs.natsServers,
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

    const app = await NestFactory.createMicroservice<MicroserviceOptions>(
      AppModule,
      {
        transport: Transport.NATS,
        options: {
          servers: envs.natsServers,
        }
      }
    )

    app.useGlobalPipes(
      new ValidationPipe({
        whitelist: true,
        forbidNonWhitelisted: true,
  
      }),
    );

    await app.listen();

    logger.log(`Microservice running on port ${envs.port}`)

  }

}
bootstrap();
