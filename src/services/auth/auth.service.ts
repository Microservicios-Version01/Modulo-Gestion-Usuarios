import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { RpcException } from '@nestjs/microservices';
import {
  RegisterUserDto,
  LoginUserDto,
} from '@renzosanchez1357/libreria-compartida-microservicios01';
import bcrypt from 'bcrypt';
import { JwtPayload } from './interfaces/jwt-payload.interface';
import { envs } from 'src/config';
import { UsuarioService } from '../admin/users/usuario.service';

@Injectable()
export class AuthService {
  // QUESTION: Cual es la diferencia entre una interfaz y un dto?

  constructor(
    private readonly jwtService: JwtService,
    private readonly usuarioService: UsuarioService,
  ) {}

  /*
    Se utiliza la libreria bcrypt, para encriptar con un hash las constraseñas de los usuarios,
    un hash, basicamente es un algoritmo de encriptación unidireccional, 
    es decir, que no se puede desencriptar, sino que 
    * se compara el hash de la contraseña ingresada con el hash almacenado en la base de datos.
  */

  //* METODO CREAR TOKEN CON NUESTRO JWT_SECRET ("FIRMAR")
  async signJWT(payload: JwtPayload) {
    return this.jwtService.sign(payload);
  }

  async verifyToken(token: string) {
    try {
      /* 
        Si el token, no obtiene un firma basada en esa llave,
        entonces no va a hacer match y el payload no se va a poder obtener y se lanza la excepcion
      */
      // quitamos el identificador unico (subject), la fecha de creacion(issued at), expiracion(expiration)
      const { sub, iat, exp, ...user } = this.jwtService.verify(token, {
        secret: envs.jwtSecret,
      });

      return {
        user: user,
        token: await this.signJWT(user),
      };
    } catch (error) {
      throw new RpcException({
        status: 401,
        message: 'Invalid token',
      });
    }
  }

  //* REGISTRAR USUARIO
  async registerUser(resgisterUserDto: RegisterUserDto) {
    const { email, name, password } = resgisterUserDto;

    try {
      // Busca al usuario
      const user = await this.usuarioService.findByEmail(email);

      // Si existe, saca error
      if (user) {
        throw new RpcException({
          status: 400,
          message: 'Usuario ya existe',
        });
      }

      // Si NO existe, lo crea
      const newUser = await this.usuarioService.create({
        email: email,
        name: name,
        //* volvemos la constraseña a un hash, con bcrypt
        password: bcrypt.HashSync(password, 10), // TODO: encriptar / hash
      });

      // Retorna al usuario creado
      const { password: __, ...rest } = newUser;

      return {
        user: rest,
        token: await this.signJWT(rest),
      };
    } catch (error) {
      throw new RpcException({
        status: 400,
        message: 'Hubo un error al intentar registrar al Usuario',
      });
    }
  }

  //* LOGIN USUARIO
  async loginUser(loginUserDto: LoginUserDto) {
    const { email, password } = loginUserDto;

    try {
      // Busca al usuario
      const user = await this.usuarioService.findByEmail(email);

      // Si no existe, da error
      if (!user) {
        throw new RpcException({
          status: 400,
          message: 'Credenciales invalidas',
        });
      }

      // Si la constraseña no es correcta, da error
      const isPasswordValid = bcrypt.compareSync(password, user.password);
      if (!isPasswordValid) {
        throw new RpcException({
          status: 400,
          message: 'Contraseña no valida',
        });
      }

      const { password: __, ...rest } = user;

      // Retornamos al usuario logeado, y su token verificado
      return {
        user: rest,
        token: await this.signJWT(rest),
      };
    } catch (error) {
      throw new RpcException({
        status: 400,
        message: 'Hubo un error al intentar loggear al Usuario',
      });
    }
  }
}
