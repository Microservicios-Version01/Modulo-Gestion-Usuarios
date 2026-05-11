/* eslint-disable @typescript-eslint/no-unsafe-member-access */
import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { PrometheusModule } from '@willsoto/nestjs-prometheus';
import { TypeOrmModule } from '@nestjs/typeorm';

import { UsuarioModule } from './services/users/usuario.module';
import { NatsModule } from './config/transports/nats.module';
import { AuthModule } from './services/auth/auth.module';
import { SeedModule } from './seed/seed.module';

@Module({
  imports: [
    PrometheusModule.register({
      path: '/metrics',
      defaultLabels: { app: 'users-ms' },
    }),
    AuthModule,
    ConfigModule.forRoot(),
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: process.env.DB_HOST,
      port: Number(process.env.DB_PORT),
      database: process.env.DB_NAME,
      username: process.env.DB_USERNAME,
      password: process.env.DB_PASSWORD,
      autoLoadEntities: true,
      synchronize: false,
    }),
    UsuarioModule,
    SeedModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
