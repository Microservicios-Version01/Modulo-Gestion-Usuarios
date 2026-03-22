import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { PermisosModule } from '../admin/permits/permisos.module';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';
import { JwtModule } from '@nestjs/jwt';
import { envs } from 'src/config';
import { Usuario } from '../admin/users/entities/user.entity';
import { UsuarioModule } from '../admin/users/usuario.module';

@Module({
  imports: [
    UsuarioModule,
    PermisosModule,
    JwtModule.register({
      global: true,
      secret: envs.jwtSecret,
      signOptions: { expiresIn: '2h' },
    }),
  ],
  controllers: [AuthController],
  providers: [AuthService],
})
export class AuthModule {}
