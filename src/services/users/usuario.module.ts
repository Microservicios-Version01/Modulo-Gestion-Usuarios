import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { Usuario } from './entities/user.entity';
import { UsuarioController } from './usuario.controller';
import { UsuarioService } from './usuario.service';
import { Cliente } from './entities/client.entity';
import { Administrador } from './entities/admin.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Usuario, Cliente, Administrador])],
  controllers: [UsuarioController],
  providers: [UsuarioService],
  exports: [UsuarioService],
})
export class UsuarioModule {}
