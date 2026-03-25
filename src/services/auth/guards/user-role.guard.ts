import { CanActivate, ExecutionContext, Injectable } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { Usuario } from 'src/services/users/entities/user.entity';
import { META_ROLES } from '../decorators/meta-roles.decorator';
import { ValidRoles } from '../../../common/interfaces';
import { RpcException } from '@nestjs/microservices';
import { Administrador } from 'src/services/users/entities/admin.entity';

/*
   * GUARDS:

    Un Guard es una clase que implementa la interfaz CanActivate y se utiliza para controlar
    el acceso a rutas/métodos basándose en condiciones específicas. Los Guards se ejecutan
    después del middleware pero antes del controlador, permitiendo autorizar o denegar
    el acceso a un endpoint.
    
    En este caso, AuthGuard() es un guard proporcionado por @nestjs/passport que valida
    si el usuario está autenticado verificando el token JWT en la solicitud. Si el token
    es válido, permite que la solicitud continúe; si no, rechaza el acceso.

*/
@Injectable()
export class UserRoleGuard implements CanActivate {
  constructor(private readonly reflector: Reflector) {}
  canActivate(context: ExecutionContext): boolean {
    // Sacamos los datos(roles) válidos del decorador META_ROLES(etiqueta:roles), asociado al método actual (por el guard)
    const validRoles: string[] = this.reflector.get(
      // < reflector es para leer metadatos del metodo
      META_ROLES,
      context.getHandler(), // < el contexto es (el metodo actual)
    );

    // Si no hay roles válidos definidos, permite el acceso (no hay restricción)
    if (!validRoles) return true;

    const req = context.switchToRpc().getData();
    const user = req.user as Usuario;

    if (!user)
      throw new RpcException({ status: 400, message: 'User not found' });

    // Si el tipo de usuario está en los roles válidos permitidos, permite el acceso
    if (validRoles.includes(user.tipo as ValidRoles)) return true;

    // Si el tipo no coincide, verifica el cargo/puesto del usuario
    if (user.tipo === 'administrador') {
      const admin = user as Administrador;
      if (validRoles.includes(admin.cargo)) return true;
    }

    // Si el usuario no tiene un rol válido, deniega el acceso
    throw new RpcException({ status: 403, message: `Acceso denegado` });
  }
}
