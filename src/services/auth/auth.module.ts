import { Module } from '@nestjs/common';
import { PermisosModule } from '../admin/permits/permisos.module';
import { UsuarioModule } from '../admin/users/usuario.module';

import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';

import { JwtModule } from '@nestjs/jwt';
import { envs } from 'src/config';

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
