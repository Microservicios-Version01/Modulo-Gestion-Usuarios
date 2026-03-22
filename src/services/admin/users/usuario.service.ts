import { Injectable } from '@nestjs/common';

import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { Usuario } from './entities/user.entity';
import { PermisosService } from '../permits/permisos.service';

@Injectable()
export class UsuarioService {
  constructor(
    @InjectRepository(Usuario)
    private readonly usuarioRepository: Repository<Usuario>,
    private readonly permisoService: PermisosService,
  ) {}

  //* READ
  async findByEmail(email: string): Promise<Usuario | null> {
    const usuario = await this.usuarioRepository.findOne({
      where: { email },
    });
    return usuario;
  }

  async findAll() {
    const usuarios = await this.usuarioRepository.find({});
    return usuarios;
  }

  //* CREATE - UPDATE - DELETE
  async create(usuarioDTO: any): Promise<Usuario> {
    //* Caso 1: cascade = true for (perfiles/permisos/roles)
    const usuarioEntity = this.usuarioRepository.create(usuarioDTO);
    const newUser = await this.usuarioRepository.save(usuarioEntity);
    return newUser;

    // IMPORTANT: piensa en la logica del primaryKey del usuario, con los perfiles, roles y permisos
    // const perfil = await this.perfilService.findByEmail(usuarioDTO.perfil);
  }

  // TODO
  async update() {}

  async delete(id: string) {
    // const query = this.usuarioRepository.createQueryBuilder('usuario');
    // usuarioid =
    // try {
    //   return await query
    //               .delete()
    //               .where({ usuario. })
    //               .execute;
    // } catch (error){
    //   //? Ingresar un logger?
    //   console.log(error);
    // }
  }

  async deleteAll() {
    const query = this.usuarioRepository.createQueryBuilder('usuario');

    try {
      return await query.delete().execute;
    } catch (error) {
      //? Ingresar un logger?
      console.log(error);
    }
  }
}
