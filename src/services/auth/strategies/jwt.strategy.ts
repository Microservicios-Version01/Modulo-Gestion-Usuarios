import { ExtractJwt, Strategy } from 'passport-jwt';
import { PassportStrategy } from '@nestjs/passport';
import { Injectable, UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Usuario } from 'src/services/admin/users/entities/user.entity';
import { JwtPayload } from '../interfaces/jwt-payload.interface';

// docs: https://docs.nestjs.com/recipes/passport#implementing-passport-jwt
/*
  * DESCRIPCION:
  Estrategia de JWT Passport, basicamente intercepta cada solicitud y
   - extrae el token del header Authorization: Bearer <token> (estandar de autenticacion HTTP)
   - Verifica la firma con jwtSecret
   - Si es valida, Ejecuta validate() y mete el usuario en req.user
*/
@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(
    @InjectRepository(Usuario)
    private readonly userRepository: Repository<Usuario>,
    configService: ConfigService,
  ) {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(), // extrae el bearer token
      ignoreExpiration: false,
      secretOrKey: configService.get<string>('JWT_SECRET') ?? '',
    });
  }

  async validate(payload: JwtPayload): Promise<Usuario> {
    const { email } = payload;
    const user = await this.userRepository.findOne({
      where: { email },
    });

    // No encuentra usuario
    if (!user) {
      throw new UnauthorizedException('Token not valid');
    }

    // Usuario no activo
    if (!user.isActive) {
      throw new UnauthorizedException('Token not valid');
    }

    return user;

    // return { userId: payload.sub, username: payload.username };
  }
}
