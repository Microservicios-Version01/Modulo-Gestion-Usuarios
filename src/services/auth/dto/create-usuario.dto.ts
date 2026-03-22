import { IsNotEmpty, IsOptional, IsString, Length } from 'class-validator';
import { Type } from 'class-transformer';

import { Permiso } from 'src/services/admin/permits/entities/permisos.entity';

export class CrearUsuariodto {
  @IsOptional()
  username: string;

  @IsOptional()
  email: string;

  @IsString()
  @IsNotEmpty()
  @Length(8, 30)
  password: string;

  @IsOptional()
  created_at: Date;

  @IsOptional()
  updated_at: Date;

  // CHECK: Crear DTOs
  // @IsOptional()
  // @Type(() => perfilDTO)
  // Perfil: Perfil; // 1 usuario, puede tener 1 perfil

  // @IsOptional()
  // @Type(() => rolDTO)
  // roles: Rol[]; // muchos usuarios, pueden tener muchos roles
}
