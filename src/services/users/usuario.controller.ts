import { Controller } from '@nestjs/common';
import { MessagePattern, Payload } from '@nestjs/microservices';
import { UsuarioService } from './usuario.service';
import { UpdateUsuarioDto } from '../../common/dto';

@Controller()
export class UsuarioController {
  constructor(private readonly usuarioService: UsuarioService) {}

  //* FIND by UUID:
  @MessagePattern('usuario.getOne')
  getUsuario(@Payload() id: string) {
    return this.usuarioService.findByUUID(id);
  }

  //* FIND ALL:
  @MessagePattern('usuario.getAll')
  getAllUsuarios() {
    return this.usuarioService.findAll();
  }

  //* UPDATE:
  @MessagePattern('usuario.update')
  updateUsuario(
    @Payload() payload: { id: string; usuarioDto: UpdateUsuarioDto },
  ) {
    return this.usuarioService.update(payload.id, payload.usuarioDto);
  }

  //* DELETE by UUID:
  @MessagePattern('usuario.delete')
  deleteUsuario(@Payload() id: string) {
    return this.usuarioService.delete(id);
  }
}
