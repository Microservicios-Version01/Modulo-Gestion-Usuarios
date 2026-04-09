import { Body, Controller, Post } from '@nestjs/common';
import { AuthService } from './auth.service';
import { MessagePattern, Payload } from '@nestjs/microservices';
import {
  LoginUserDto,
  ChangePasswordDto,
  RegisterAdminDto,
  RegisterClientDto,
} from '../../common/dto';

@Controller()
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  // OJO: Recuerda guardar el token en las cookies/storage
  // NOTE: Ademas, para hacer loggout, simplemente las tienes que borrar en el frontend
  /* IMPORTANT :
    Un loggout, mas elaborado, seria creando una tabla con los tokens secundarios, un refresh token,
    con fecha de expiración, más larga que el jwt normal (acortas su duracion), que guardaras en BD, y que al hacer loggout
    y la uses para validar, de ahi, al hacer loggout, la borras de la db 
  */

  @MessagePattern('auth.register.client')
  registerUser(@Payload() registerClientDto: RegisterClientDto) {
    return this.authService.registerClient(registerClientDto);
  }

  @MessagePattern('auth.register.admin')
  registerAdmin(@Payload() registerAdminDto: RegisterAdminDto) {
    return this.authService.registerAdmin(registerAdminDto);
  }

  @MessagePattern('auth.login.user')
  loginUser(@Payload() loginUserDto: LoginUserDto) {
    return this.authService.loginUser(loginUserDto);
  }

  @MessagePattern('auth.verify.user')
  verifyToken(@Payload() token: string) {
    return this.authService.verifyToken(token);
  }

  @MessagePattern('auth.change.password')
  changePassword(@Payload() changePasswordDto: ChangePasswordDto) {
    return this.authService.changePassword(changePasswordDto);
  }
}
