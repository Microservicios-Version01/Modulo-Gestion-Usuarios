import { Injectable } from '@nestjs/common';

import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { Usuario } from './entities/user.entity';
import { PermisosService } from '../permits/permisos.service';

// CHECK: Usar el registerdto?
import { CrearUsuariodto } from 'src/services/dto/auth';

@Injectable()
export class UsuarioService {
  constructor(
    @InjectRepository(Usuario)
    private readonly usuarioRepository: Repository<Usuario>,
    private readonly permisoService: PermisosService,
  ) {}

  // TODO: Cambiar los dto, por interfaces?

  //* CREATE:
  async create(usuarioDTO: CrearUsuariodto): Promise<Usuario> {
    //* Caso 1: cascade = true para los permisos
    const usuarioEntity = this.usuarioRepository.create(usuarioDTO);
    return await this.usuarioRepository.save(usuarioEntity);

    // IMPORTANT: piensa en la logica de los permisos
    /*
      Con cascade: true funciona así:
        const nuevoUsuario = {
          username: "juan",
          email: "juan@mail.com",
          permisos: [{ id: 1 }, { id: 2 }] // Permisos se asocian automáticamente
        };
        await usuarioRepository.save(nuevoUsuario);
    */
  }

  //* FIND ALL:
  async findAll(): Promise<Usuario[]> {
    const usuarios = await this.usuarioRepository.find({});
    return usuarios;
  }

  //* FIND by Email:
  async findByEmail(email: string): Promise<Usuario | null> {
    const usuario = await this.usuarioRepository.findOne({
      where: { email },
      select: { email: true, password: true },
    });
    return usuario;
  }

  // TODO: UPDATE:
  async update() {}

  // MAINTENANCE: DELETE by UUID:
  async delete(id: string) {
    const query = this.usuarioRepository.createQueryBuilder('usuario');
    // usuarioid =
    try {
      return await // .where({ usuario. })
      query.delete().execute;
    } catch (error) {
      // ingresar logger
    }
  }
}
