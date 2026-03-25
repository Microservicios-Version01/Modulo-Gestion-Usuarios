import { Injectable } from '@nestjs/common';
import { RpcException } from '@nestjs/microservices';

import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { Usuario } from './entities/user.entity';
import { IRegisterUser, IUpdateUser } from 'src/common/interfaces';

@Injectable()
export class UsuarioService {
  constructor(
    @InjectRepository(Usuario)
    private readonly usuarioRepository: Repository<Usuario>,
  ) {}

  //* CREATE:
  async create(usuarioDTO: IRegisterUser): Promise<Usuario> {
    const usuarioEntity = this.usuarioRepository.create(usuarioDTO);
    return await this.usuarioRepository.save(usuarioEntity);
  }

  //* FIND ALL:
  async findAll(): Promise<Usuario[]> {
    const usuarios = await this.usuarioRepository.find();
    return usuarios;
  }
  // WARNING: Cuando realizes un findOne, JAMAS regresar el password
  //* FIND by UUID:
  async findByUUID(id: string): Promise<Usuario | null> {
    const usuario = await this.usuarioRepository.findOne({
      where: { id },
      select: {
        id: true,
        email: true,
        username: true,
        isActive: true,
        tipo: true,
      },
    });
    return usuario;
  }

  //* FIND by EMAIL:
  async findByEmail(email: string): Promise<Usuario | null> {
    const usuario = await this.usuarioRepository.findOne({
      where: { email: email.toLowerCase().trim() },
      select: {
        id: true,
        email: true,
        username: true,
        password: true,
        isActive: true,
        tipo: true,
      },
    });
    return usuario;
  }

  //* UPDATE (datos generales, sin contraseña):
  async update(id: string, data: IUpdateUser): Promise<Usuario> {
    const user = await this.findByUUID(id);

    if (!user) {
      throw new RpcException({ status: 404, message: 'Usuario no encontrado' });
    }

    Object.assign(user, data);
    /*
      Se usa el metodo Object.assign() de javascript,
      se toma el objeto user y se copia en él todas las propiedades del objeto data,
      si alguna propiedad de data, ya existe en user, la sobrescribe,
      si no existe, la agrega 
      (Aqui, no agrega mas propiedades, de las que deberia tener, gracias a la interfaz IUpdateUser).
    */
    return await this.usuarioRepository.save(user);
  }

  //* UPDATE PASSWORD (llamado desde auth.service tras validar contraseña anterior):
  async updatePassword(id: string, hashedPassword: string): Promise<void> {
    await this.usuarioRepository.update(id, { password: hashedPassword });
  }

  //* SOFT DELETE (desactiva al usuario, no lo elimina de la BD):
  async delete(id: string): Promise<void> {
    const user = await this.findByUUID(id);

    if (!user) {
      throw new RpcException({ status: 404, message: 'Usuario no encontrado' });
    }

    await this.usuarioRepository.update(id, { isActive: false });
  }
}
