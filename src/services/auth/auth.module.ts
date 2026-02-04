import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { PermisosModule } from '../permisos/permisos.module';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';


@Module({
  imports: [TypeOrmModule.forFeature([Usuario]), PermisosModule],
  controllers: [AuthController],
  providers: [AuthService],
})
export class UsuarioModule {}
