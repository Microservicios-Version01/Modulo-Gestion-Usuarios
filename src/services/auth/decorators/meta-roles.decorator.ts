import { SetMetadata } from '@nestjs/common';
import { ValidRoles } from '../../../common/interfaces';

// Clave del metadato que almacena los valores de los roles autorizados
export const META_ROLES = 'roles';
// la etiqueta, y lo que ingreses (el "...args"), son los datos

export const MetaRoles = (...args: ValidRoles[]) => {
  return SetMetadata(META_ROLES, args);
  /*
    SetMetadata es una función que guarda un par clave-valor en las propiedades internas
    del controlador/metodo, es como poner una etiqueta con datos a una caja.
    - Permite que los guards puedan acceder a esa información en tiempo de ejecución
  */
};
