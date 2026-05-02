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

  // OJO: Acuerdate de las cookies
  /*
   * Recuerda guardar el token en las cookies/storage
   * Para hacer loggout, simplemente las tienes que borrar en el frontend
   */

  //* REGISTER CLIENT
  @MessagePattern('auth.register.client')
  registerUser(@Payload() registerClientDto: RegisterClientDto) {
    return this.authService.registerClient(registerClientDto);
  }

  //* REGISTER ADMIN
  @MessagePattern('auth.register.admin')
  registerAdmin(@Payload() registerAdminDto: RegisterAdminDto) {
    return this.authService.registerAdmin(registerAdminDto);
  }

  /// LOGIN USER
  @MessagePattern('auth.login.user')
  loginUser(@Payload() loginUserDto: LoginUserDto) {
    return this.authService.loginUser(loginUserDto);
  }

  /// CHANGE PASSWORD
  @MessagePattern('auth.change.password')
  changePassword(@Payload() changePasswordDto: ChangePasswordDto) {
    return this.authService.changePassword(changePasswordDto);
  }

  //? VERIFY USER
  @MessagePattern('auth.verify.user')
  verifyToken(@Payload() token: string) {
    return this.authService.verifyToken(token);
  }

  /* NOTE: Para un loggout, mas elaborado
  Seria creando una tabla con los tokens secundarios, un refresh token,
  con fecha de expiración, más larga que el jwt normal (acortas su duracion), que guardaras en BD, y que al hacer loggout
  y la uses para validar, de ahi, al hacer loggout, la borras de la db 
*/
}
