import { Controller } from '@nestjs/common';
import { MessagePattern, Payload } from '@nestjs/microservices';
import { UsuarioService } from './usuario.service';
import { UpdateUsuarioDto, UpdateAddressDto } from '../../common/dto';

@Controller()
export class UsuarioController {
  constructor(private readonly usuarioService: UsuarioService) {}

  //* FIND USER by UUID:
  @MessagePattern('usuario.getOne')
  getUser(@Payload() id: string) {
    return this.usuarioService.findByUUID(id);
  }
  //* FIND CLIENT by UUID:
  @MessagePattern('usuario.getOneClient')
  getCliente(@Payload() id: string) {
    return this.usuarioService.findClientByUUID(id);
  }
  //* FIND ADMIN by UUID:
  @MessagePattern('usuario.getOneAdmin')
  getAdmin(@Payload() id: string) {
    return this.usuarioService.findAdminByUUID(id);
  }

  //? FIND ALL USERS:
  @MessagePattern('usuario.getAll')
  getAllUsuarios() {
    return this.usuarioService.findAll();
  }
  //? FIND ALL CLIENTS:
  @MessagePattern('usuario.getAllClients')
  getAllClientes() {
    return this.usuarioService.findAllClients();
  }
  //? FIND ALL ADMINS:
  @MessagePattern('usuario.getAllAdmins')
  getAllAdmins() {
    return this.usuarioService.findAllAdmins();
  }

  /// UPDATE USER
  @MessagePattern('usuario.update')
  updateUsuario(
    @Payload() payload: { id: string; usuarioDto: UpdateUsuarioDto },
  ) {
    return this.usuarioService.update(payload.id, payload.usuarioDto);
  }
  /// UPDATE USER IMAGE
  @MessagePattern('usuario.updateImage')
  updateUserImage(@Payload() data: { id: string; imageUrl: string }) {
    return this.usuarioService.updateUserImage(data.id, data.imageUrl);
  }
  /// UPDATE USER ADDRESS
  @MessagePattern('usuario.updateAddress')
  updateAddress(
    @Payload() payload: { id: string; addressDto: UpdateAddressDto },
  ) {
    return this.usuarioService.updateAddress(payload.id, payload.addressDto);
  }

  //! SOFT DELETE USER by UUID:
  @MessagePattern('usuario.delete')
  deleteUsuario(@Payload() id: string) {
    return this.usuarioService.delete(id);
  }

  //! SOFT DELETE CLIENT (self deletion):
  @MessagePattern('usuario.deleteClient')
  deleteClient(@Payload() id: string) {
    return this.usuarioService.deleteClient(id);
  }
}
