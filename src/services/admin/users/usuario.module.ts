import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { Usuario } from './entities/user.entity';
import { UsuarioController } from './usuario.controller';
import { UsuarioService } from './usuario.service';

import { PermisosModule } from '../permits/permisos.module';

@Module({
  imports: [TypeOrmModule.forFeature([Usuario]), PermisosModule],
  controllers: [UsuarioController],
  providers: [UsuarioService],
  exports: [UsuarioService],
})
export class UsuarioModule {}
