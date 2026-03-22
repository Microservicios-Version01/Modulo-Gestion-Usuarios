import { IsString, IsOptional } from 'class-validator';
import { CrearUsuariodto } from './create-usuario.dto';

export class CreateAdministradorDto extends CrearUsuariodto {
  @IsString()
  @IsOptional()
  cargo: string;

  @IsString()
  @IsOptional()
  departamento?: string;

  // @IsOptional()
  // @Type(() => permisosDTO)
  // permisos: Permiso[]; // muchos usuarios, pueden tener muchos permisos
}
