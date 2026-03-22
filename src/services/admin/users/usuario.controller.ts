import { Controller } from '@nestjs/common';
import { MessagePattern, Payload } from '@nestjs/microservices';
import { UsuarioService } from './usuario.service';

@Controller()
export class UsuarioController {
  constructor(private readonly usuarioService: UsuarioService) {}

  //*Pipelines?

  //* FIND ALL:
  @MessagePattern('usuario.getAll')
  getAllUsuarios() {
    return this.usuarioService.findAll();
  }

  // QUESTION: Buscar usuario por uuid?
  //* FIND by Email:
  @MessagePattern('usuario.getOne')
  getUsuario(@Payload() email: string) {
    return this.usuarioService.findByEmail(email);
  }

  //* UPDATE:
  @MessagePattern('usuario.update')
  updateUsuario(@Payload() payload: { id: string; usuarioDto: any }) {
    // return this.usuarioService.update(payload.id, payload.usuarioDto);
  }

  //* DELETE by UUID:
  @MessagePattern('usuario.delete')
  deleteUsuario(@Payload() id: string) {
    return this.usuarioService.delete(id);
  }
}
