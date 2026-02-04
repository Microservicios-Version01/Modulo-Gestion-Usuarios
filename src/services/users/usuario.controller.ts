import { Controller } from '@nestjs/common';
import { MessagePattern, Payload } from '@nestjs/microservices';
import { UsuarioService } from './usuario.service';
import { CrearUsuariodto } from './dto/create-usuario.dto';

@Controller()
export class UsuarioController {

    constructor(private readonly usuarioService: UsuarioService) {}

    //*Pipelines?

    //* READ Patterns:
    @MessagePattern('usuario.getAll')
    getAllUsuarios() {
        return this.usuarioService.findAll();
    }   

    @MessagePattern('usuario.getOne')
    getUsuario(@Payload() id: number) {
        return this.usuarioService.findOne(id);
    }   

    //* CREATE Pattern:
    //* Posts:
    /* Se le puede retornar datos al cliente (con un return), 
    si es que se quiere confirmar de la creacion,actualizacion, etc del dato */
    // OJO: return en el post
    @MessagePattern('usuario.create')
    createUsuario(@Payload() usuarioDto: CrearUsuariodto) {
        return this.usuarioService.new(usuarioDto);
    }   

    //* UPDATE Pattern:
    @MessagePattern('usuario.update')
    updateUsuario(@Payload() payload: { id: string; usuarioDto: any }) {   
        return this.usuarioService.update(payload.id, payload.usuarioDto);
    }   

    //* DELETE Pattern:
    @MessagePattern('usuario.delete')
    deleteUsuario(@Payload() id: string) {    
        return this.usuarioService.delete(id);
    }
}
