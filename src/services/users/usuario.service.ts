import { HttpStatus, Injectable } from '@nestjs/common';
import { RpcException } from '@nestjs/microservices';

import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { Usuario } from './entities/user.entity';
import { Cliente } from './entities/client.entity';
import { Administrador } from './entities/admin.entity';
import { Direccion } from './entities/direccion.entity';

import {
  IUpdateUser,
  IRegisterAdmin,
  IRegisterClient,
} from 'src/common/interfaces/auth.interfaces';
import { UpdateAddressDto } from '../../common/dto';

// WARNING : TypeORM migrations
/*
  / TypeORM + synchronize: true: Auto-syncs on each startup
  / (convenient but risky in production—could drop columns/tables if entities change)

  Your Users service can handle schema changes automatically in the container,
  but be aware that in production, synchronize: true is generally not recommended.
  Consider switching to TypeORM migrations for safer schema management,
  similar to how Logistics and Products use Prisma.
*/

@Injectable()
export class UsuarioService {
  constructor(
    @InjectRepository(Usuario)
    private readonly usuarioRepository: Repository<Usuario>,

    @InjectRepository(Cliente)
    private readonly clientRepository: Repository<Cliente>,

    @InjectRepository(Administrador)
    private readonly adminiRepository: Repository<Administrador>,

    @InjectRepository(Direccion)
    private readonly direccionRepository: Repository<Direccion>,
  ) {}

  //* CREATE CLIENT
  async create(clientDTO: IRegisterClient): Promise<Cliente> {
    /// Validar que username no exista
    const existingUser = await this.findByUsername(clientDTO.username);
    if (existingUser) {
      throw new RpcException({
        message: 'Usuario ya existe',
      });
    }
    const clientEntity = this.clientRepository.create(clientDTO);
    return await this.clientRepository.save(clientEntity);
  }
  //* CREATE ADMIN
  async createAdmin(admin: IRegisterAdmin): Promise<Administrador> {
    /// Validar que username no exista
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

  //* FIND ALL USERS
  async findAll(): Promise<Usuario[]> {
    return this.usuarioRepository.find();
  }
  //* FIND ALL CLIENTS
  async findAllClients(): Promise<Cliente[]> {
    return this.clientRepository.find();
  }
  //* FIND ALL ADMINS
  async findAllAdmins(): Promise<Administrador[]> {
    return this.adminiRepository.find();
  }

  //* FIND USER by UUID
  /// Usuario general - without password - aplica a cualquier tipo
  async findByUUID(id: string): Promise<Usuario | null> {
    // WARNING: Cuando realizes un findOne, JAMAS regresar el password
    // El password se excluye automaticamente, por el select: false de la entidad
    return this.usuarioRepository.findOne({
      where: { id },
    });
  }
  //* FIND USER by UUID with PASSWORD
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
  //* FIND USER by EMAIL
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
  //* FIND USER by USERNAME
  async findByUsername(username: string): Promise<Usuario | null> {
    const usuario = await this.usuarioRepository.findOne({
      where: { username: username.trim() },
    });
    return usuario;
  }
  //* FIND CLIENT by UUID
  async findClientByUUID(id: string): Promise<Cliente | null> {
    return this.clientRepository.findOne({ where: { id } });
  }
  //* FIND ADMIN by UUID
  async findAdminByUUID(id: string): Promise<Administrador | null> {
    return this.adminiRepository.findOne({ where: { id } });
  }

  //* UPDATE USER
  /// Datos generales, sin contraseña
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
  //* UPDATE USER - PASSWORD
  /// Llamado desde auth.service tras validar contraseña anterior
  async updatePassword(id: string, hashedPassword: string) {
    await this.usuarioRepository.update(id, { password: hashedPassword });
  }
  //* UPDATE USER IMAGE
  async updateUserImage(id: string, imageUrl: string) {
    const user = await this.findByUUID(id);

    if (!user) {
      throw new RpcException({
        status: HttpStatus.NOT_FOUND,
        message: 'Usuario no encontrado',
      });
    }

    await this.usuarioRepository.update(id, { imageUrl });

    return {
      message: `Imagen del usuario #${id} actualizada exitosamente`,
      data: { ...user, imageUrl },
      status: HttpStatus.OK,
    };
  }

  //* UPDATE USER ADDRESS (upsert)
  async updateAddress(id: string, dto: UpdateAddressDto) {
    const user = await this.findByUUID(id);

    if (!user) {
      throw new RpcException({
        status: HttpStatus.NOT_FOUND,
        message: 'Usuario no encontrado',
      });
    }

    if (user.direccion) {
      await this.direccionRepository.update(user.direccion.id, dto);
    } else {
      const nueva = this.direccionRepository.create({ ...dto, usuario: user });
      await this.direccionRepository.save(nueva);
    }

    return await this.findByUUID(id);
  }

  //* SOFT DELETE USER
  /// Desactiva al usuario, no lo elimina de la BD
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

  //* SOFT DELETE CLIENT (self-deletion)
  /// Solo permite que un cliente elimine su propia cuenta
  async deleteClient(id: string) {
    const user = await this.findByUUID(id);

    if (!user) {
      throw new RpcException({ status: 404, message: 'Usuario no encontrado' });
    }

    if (user.tipo !== 'Cliente') {
      throw new RpcException({
        status: 403,
        message: 'Solo los clientes pueden eliminar su cuenta por este método',
      });
    }

    await this.usuarioRepository.update(id, {
      isActive: false,
    });

    const deletedUser = await this.findByUUID(id);

    return {
      message: `Tu cuenta ha sido eliminada exitosamente`,
      data: deletedUser,
      status: HttpStatus.OK,
    };
  }
}
