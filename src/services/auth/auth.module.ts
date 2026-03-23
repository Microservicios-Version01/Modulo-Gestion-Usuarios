import { Module } from '@nestjs/common';
import { PermisosModule } from '../admin/permits/permisos.module';
import { UsuarioModule } from '../admin/users/usuario.module';

import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';

import { JwtModule } from '@nestjs/jwt';
import { envs } from 'src/config';
import { PassportModule } from '@nestjs/passport';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { JwtStrategy } from './strategies/jwt.strategy';
import { TypeOrmModule } from '@nestjs/typeorm';

@Module({
  imports: [
    UsuarioModule,
    PermisosModule,
    // Registro con redes sociales (Passport)
    PassportModule.register({ defaultStrategy: 'jwt' }),
    JwtModule.registerAsync({
      // ConfigService, servicio(intermediario) de Nest, para gestionar variables de entorno de forma segura
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (ConfigService: ConfigService) => {
        return {
          global: true,
          secret: ConfigService.get('JWT_SECRET'),
          signOptions: {
            expiresIn: '2h',
          },
        };
      },
    }),
  ],
  controllers: [AuthController],
  // Recuerda que los providers son los servicios que se pueden inyectar en el modulo, de las importaciones
  providers: [AuthService, JwtStrategy],
  // Los exports muestran, qué servicios estan disponibles en otros modulos que importen este
  exports: [TypeOrmModule, JwtStrategy, PassportModule, JwtModule],
})
export class AuthModule {}
