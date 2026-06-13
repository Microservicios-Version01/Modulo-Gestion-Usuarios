import { Injectable } from '@nestjs/common';
import { RpcException } from '@nestjs/microservices';

import { UsuarioService } from '../users/usuario.service';

import bcrypt from 'bcrypt';
import {
  JwtPayload,
  ILoginUser,
  IChangePassword,
  IRegisterAdmin,
  IRegisterClient,
} from '../../common/interfaces';
import { JwtService } from '@nestjs/jwt';
import { envs } from 'src/config';

@Injectable()
export class AuthService {
  constructor(
    private readonly jwtService: JwtService,
    private readonly usuarioService: UsuarioService,
  ) {}

  /*
    * JWT TOKEN
    Sirve para verificar y mantener activa la sesion del usuario,
    el payload del token tiene fecha de expiración,
    por eso se tiene que regenerar de vez en cuando al verificarse.

    * ENCRIPTACION
    Se utiliza la libreria bcrypt, para encriptar con un hash las constraseñas de los usuarios,
    un hash, basicamente es un algoritmo de encriptación unidireccional, 
    es decir, que no se puede desencriptar, sino que,
    se compara el hash de la contraseña ingresada con el hash almacenado en la base de datos.

    * Forma de la solicitud (EL TOKEN)
      - Header - tipo de token (JWT)
      - Payload - datos (email, username, etc)
      - Firma - hash criptografico firmado con jwtSecret
  */

  //* FIRMAR JWT
  async signJWT(payload: JwtPayload) {
    return this.jwtService.sign(payload); /// < firma el token: jwt_secret + Payload
  }

  //* REVALIDAR TOKEN
  async verifyToken(token: string) {
    /// Valida que sea él, regenera token con payload fresco
    try {
      /*
       * Si el token, no obtiene la firma basada en esa llave,
       * entonces no va a hacer match y el payload no se va a poder obtener y se lanza la excepcion
       */
      /// Verificamos que el token sea legitimo para crear otro token (proceso de revalidacion)
      const { sub, iat, exp, ...payload } = this.jwtService.verify(token, {
        secret: envs.jwtSecret,
      });

      /// Consultamos el estado actual del usuario en la BD para detectar cuentas desactivadas
      const user = await this.usuarioService.findByUUID(payload.id);

      if (!user) {
        throw new RpcException({
          status: 401,
          message: 'Usuario no encontrado',
        });
      }

      if (!user.isActive) {
        throw new RpcException({ status: 401, message: 'Cuenta desactivada' });
      }
      return {
        user: payload,
        /// Retornamos un token nuevo con datos frescos de la BD
        token: await this.signJWT(payload),
      };
    } catch (error) {
      if (error instanceof RpcException) throw error;
      throw new RpcException({
        status: 401,
        message: 'Invalid token',
      });
    }
  }

  //* REGISTRAR CLIENTE
  async registerClient(resgisterClient: IRegisterClient) {
    const { email, username, password } = resgisterClient;

    try {
      /// Busca al usuario
      const user = await this.usuarioService.findByEmail(email);

      // Si YA existe, saca error
      if (user) {
        throw new RpcException({
          status: 400,
          message: 'El email del usuario ya existe',
        });
      }

      // Si NO existe, lo crea
      const newUser = await this.usuarioService.create({
        email: email,
        username: username,
        //* volvemos la constraseña a un hash, con bcrypt
        password: bcrypt.hashSync(password, 10),
        tipo: 'Cliente',
      });

      /// Retorna al usuario creado
      const { password: __, ...rest } = newUser;

      return {
        user: rest,
        token: await this.signJWT(rest),
      };
    } catch (error) {
      if (error instanceof RpcException) throw error;
      throw new RpcException({
        status: 400,
        message: error instanceof Error ? error.message : String(error),
      });
    }
  }

  //* REGISTRAR ADMINISTRADOR
  async registerAdmin(resgisterAdmin: IRegisterAdmin) {
    const { email, username, password, cargo, fullName, edad } = resgisterAdmin;

    try {
      /// Busca al usuario
      const user = await this.usuarioService.findByEmail(email);

      // Si YA existe, saca error
      if (user) {
        throw new RpcException({
          status: 400,
          message: 'El email del usuario ya existe',
        });
      }

      // Si NO existe, lo crea
      const newUser = await this.usuarioService.createAdmin({
        email: email,
        username: username,
        //* volvemos la constraseña a un hash, con bcrypt
        password: bcrypt.hashSync(password, 10),
        cargo: cargo,
        fullName: fullName,
        edad: edad,
        tipo: 'Administrador',
      });

      /// Retorna al usuario creado
      const { password: __, ...rest } = newUser;

      return {
        user: rest,
        token: await this.signJWT(rest),
      };
    } catch (error) {
      if (error instanceof RpcException) throw error;
      throw new RpcException({
        status: 400,
        message: error instanceof Error ? error.message : String(error),
      });
    }
  }

  //* LOGIN USUARIO
  async loginUser(loginUser: ILoginUser) {
    const { email, password } = loginUser;

    try {
      /// Busca al usuario
      const user = await this.usuarioService.findByEmail(email);

      // Si NO existe, da error
      if (!user) {
        throw new RpcException({
          status: 401,
          message: 'Credenciales invalidas',
        });
      }

      if (!user.isActive) {
        throw new RpcException({
          status: 401,
          message: 'Credenciales invalidas',
        });
      }

      //* Comparamos hashes, si NO son iguales dara error
      const isPasswordValid = bcrypt.compareSync(password, user.password);
      if (!isPasswordValid) {
        throw new RpcException({
          status: 401,
          message: 'Credenciales invalidas',
        });
      }

      const { password: __, ...rest } = user;

      /// Retornamos al usuario logeado, y su token verificado
      return {
        user: rest,
        token: await this.signJWT(rest),
      };
    } catch (error) {
      if (error instanceof RpcException) throw error;
      throw new RpcException({
        status: 500,
        message: error instanceof Error ? error.message : String(error),
      });
    }
  }

  //* CAMBIAR CONTRASEÑA
  async changePassword(changePassword: IChangePassword) {
    const { id, oldPassword, newPassword } = changePassword;

    try {
      /// Buscamos al usuario incluyendo la contraseña (select: true en la propiedad password)
      const user = await this.usuarioService.findByUUIDWithPassword(id);

      if (!user) {
        throw new RpcException({
          status: 404,
          message: 'Usuario no encontrado',
        });
      }

      // Verificamos que la contraseña anterior sea correcta, para permitir el cambio
      const isOldPasswordValid = bcrypt.compareSync(oldPassword, user.password);

      if (!isOldPasswordValid) {
        throw new RpcException({
          status: 400,
          message: 'La contraseña es incorrecta',
        });
      }

      // Hasheamos la nueva y la guardamos
      const hashedNew = bcrypt.hashSync(newPassword, 10);
      await this.usuarioService.updatePassword(id, hashedNew);

      return {
        status: 200,
        message: 'Contraseña actualizada correctamente',
      };
    } catch (error) {
      if (error instanceof RpcException) throw error;
      throw new RpcException({
        status: 500,
        message: error instanceof Error ? error.message : String(error),
      });
    }
  }
}
