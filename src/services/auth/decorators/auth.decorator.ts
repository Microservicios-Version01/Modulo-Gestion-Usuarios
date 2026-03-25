import { applyDecorators, UseGuards } from '@nestjs/common';
import { ValidRoles } from '../../../common/interfaces';
import { MetaRoles } from './meta-roles.decorator';
import { AuthGuard } from '@nestjs/passport';
import { UserRoleGuard } from '../guards/user-role.guard';

export function Auth(...roles: ValidRoles[]) {
  // Apply decorators combina los 3 decoradores en uno solo, asi en lugar de escribir
  return applyDecorators(
    MetaRoles(...roles), // guarda los metadatos de los roles
    UseGuards(AuthGuard('jwt'), UserRoleGuard), // activa los guards
    /*
      - El AuthGuard, verifica que el usuario este authenticado leyendo el JWT del token.
        : basicamente funciona con passport para manejar la authenticacion, utilizando la estrategia(JWT) que indiques
        -> si el JWT es valido en el header, extrae los datos del usuario del token,
          los adjunta a la solicitud (req.user) y permite que continue.
    */
  );
}
