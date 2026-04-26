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
import { PaginationDto } from 'src/common/dto/pagination.dto';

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

  //* FIND ALL USERS:
  async findAll(): Promise<Usuario[]> {
    return this.usuarioRepository.find();
  }

  //* FIND ALL CLIENTS:
  async findAllClients({ page, limit }: PaginationDto) {
    /// Si estas en página 2 y limit=10: (2-1)*10 = 10 → Salta los primeros 10, empieza en el 11
    const skip = (page - 1) * limit;

    const [clients, total] = await this.clientRepository.findAndCount({
      skip,
      take: limit,
    });

    return {
      data: clients,
      meta: {
        total, //cantidad todal de registros en bd
        page, // numero de la pagina actual que el usuario esta solicitando
        lastPage: Math.ceil(total / limit), // cuantas paginas completas caben entre el total de registros (redondeo hacia arriba)
        limit, // cuantos registros quieres por pagina
      },
    };
  }

  //* FIND ALL ADMINS:
  async findAllAdmins(): Promise<Administrador[]> {
    return this.adminiRepository.find();
  }

  // WARNING: Cuando realizes un findOne, JAMAS regresar el password

  //* FIND by UUID (usuario general, sin password - aplica a cualquier tipo):
  async findByUUID(id: string): Promise<Usuario | null> {
    // El password se excluye automaticamente por el select: false de la entidad
    return this.usuarioRepository.findOne({
      where: { id },
    });
  }
  //* FIND by UUID con password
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

  //* FIND CLIENT by UUID:
  async findClientByUUID(id: string): Promise<Cliente | null> {
    return this.clientRepository.findOne({ where: { id } });
  }
  //* FIND ADMIN by UUID:
  async findAdminByUUID(id: string): Promise<Administrador | null> {
    return this.adminiRepository.findOne({ where: { id } });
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
