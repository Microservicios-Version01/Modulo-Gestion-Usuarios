import { Controller } from '@nestjs/common';
import { MessagePattern, Payload } from '@nestjs/microservices';
import { UsuarioService } from './usuario.service';
import { UpdateUsuarioDto } from '../../common/dto';
import { ValidRoles } from 'src/common/interfaces';
import { Auth } from '../auth/decorators/auth.decorator';

@Controller()
export class UsuarioController {
  constructor(private readonly usuarioService: UsuarioService) {}

  //* FIND by UUID:
  @MessagePattern('usuario.getOne')
  @Auth(ValidRoles.moderador)
  getUsuario(@Payload() id: string) {
    return this.usuarioService.findByUUID(id);
  }

  //* FIND ALL:
  @MessagePattern('usuario.getAll')
  @Auth(ValidRoles.moderador)
  getAllUsuarios() {
    return this.usuarioService.findAll();
  }

  //* UPDATE:
  @MessagePattern('usuario.update')
  @Auth()
  updateUsuario(
    @Payload() payload: { id: string; usuarioDto: UpdateUsuarioDto },
  ) {
    return this.usuarioService.update(payload.id, payload.usuarioDto);
  }

  //* DELETE by UUID:
  @MessagePattern('usuario.delete')
  @Auth(ValidRoles.moderador)
  deleteUsuario(@Payload() id: string) {
    return this.usuarioService.delete(id);
  }
}
