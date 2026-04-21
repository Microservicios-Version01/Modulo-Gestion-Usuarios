import { HttpStatus, Injectable } from '@nestjs/common';
import { RpcException } from '@nestjs/microservices';

import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { Usuario } from './entities/user.entity';
import { Cliente } from './entities/client.entity';
import { Administrador } from './entities/admin.entity';

import {
  IUpdateUser,
  IRegisterAdmin,
  IRegisterClient,
} from 'src/common/interfaces/auth.interfaces';

/* WARNING
Puedes fijarte el payload al firmar el jwt, no me acuerdo bien como se guardo el cargo dentro del payload (me refiero al flujo), solo modifique los dto y las interfaces de Admin, para que pueda ingresar el cargo a la firma, (no se por que no lo hacia).
*/
// NOTE: Como crear migraciones en typeORM?
@Injectable()
export class UsuarioService {
  constructor(
    @InjectRepository(Usuario)
    private readonly usuarioRepository: Repository<Usuario>,

    @InjectRepository(Cliente)
    private readonly clientRepository: Repository<Cliente>,

    @InjectRepository(Administrador)
    private readonly adminiRepository: Repository<Administrador>,
  ) {}

  //* CREATE CLIENT:
  async create(clientDTO: IRegisterClient): Promise<Cliente> {
    // Validar que username no exista
    const existingUser = await this.findByUsername(clientDTO.username);
    if (existingUser) {
      throw new RpcException({
        message: 'Usuario ya existe',
      });
    }
    const clientEntity = this.clientRepository.create(clientDTO);
    return await this.clientRepository.save(clientEntity);
  }

  //* CREATE ADMIN:
  async createAdmin(admin: IRegisterAdmin): Promise<Administrador> {
    // Validar que username no exista
    const existingUser = await this.findByUsername(admin.username);
    if (existingUser) {
      throw new RpcException({
        status: 409,
        message: 'Usuario ya existe',
      });
    }

    const adminEntity = this.adminiRepository.create(admin);

    return await this.adminiRepository.save(adminEntity);
  }

  //* FIND ALL:
  async findAll(): Promise<Usuario[]> {
    const usuarios = await this.usuarioRepository.find();
    return usuarios;
  }

  // WARNING: Cuando realizes un findOne, JAMAS regresar el password
  //* FIND by UUID:
  async findByUUID(id: string): Promise<Usuario | null> {
    // CHECK: Revisa esto bien, aqui, supuestamente tienes que regresar cualquier tipo de usuario, no solo cliente
    //? O mejor lo separas, creas un find solo para clientes, y otro para administradores
    const cliente = await this.usuarioRepository.findOne({
      where: { id },
      select: {
        id: true,
        email: true,
        username: true,
        isActive: true,
        tipo: true,
        created_at: true,
        updated_at: true,
      },
    });
    return cliente;
  }
  async findByUUIDWithPassword(id: string): Promise<Usuario | null> {
    const usuario = await this.usuarioRepository.findOne({
      where: { id },
      select: {
        id: true,
        email: true,
        username: true,
        isActive: true,
        password: true,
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
        cargo: true,
      },
    });
    return usuario;
  }

  //* FIND by USERNAME:
  async findByUsername(username: string): Promise<Usuario | null> {
    const usuario = await this.usuarioRepository.findOne({
      where: { username: username.trim() },
    });
    return usuario;
  }

  //* UPDATE (datos generales, sin contraseña):
  async update(id: string, updatedUser: IUpdateUser): Promise<Usuario> {
    const user = await this.findByUUID(id);

    if (!user) {
      throw new RpcException({
        status: 404,
        message: 'Usuario no encontrado',
      });
    }

    Object.assign(user, updatedUser);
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
  async updatePassword(id: string, hashedPassword: string) {
    await this.usuarioRepository.update(id, { password: hashedPassword });
  }

  //* SOFT DELETE (desactiva al usuario, no lo elimina de la BD):
  async delete(id: string) {
    const user = await this.findByUUID(id);

    if (!user) {
      throw new RpcException({ status: 404, message: 'Usuario no encontrado' });
    }

    await this.usuarioRepository.update(id, {
      isActive: false,
    });

    const deletedUser = await this.findByUUID(id);

    return {
      message: `Usuario con id #${id} fue eliminado exitosamente`,
      data: deletedUser,
      status: HttpStatus.OK,
    };
  }
}
