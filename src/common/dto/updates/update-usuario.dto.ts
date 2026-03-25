import { IsBoolean, IsEmail, IsIn, IsOptional, IsString, Length } from 'class-validator';

export class UpdateUsuarioDto {
  @IsOptional()
  @IsString()
  @Length(1, 30)
  username?: string;

  @IsOptional()
  @IsEmail()
  email?: string;

  @IsOptional()
  @IsBoolean()
  isActive?: boolean;

  @IsOptional()
  @IsIn(['cliente', 'administrador'])
  tipo?: 'cliente' | 'administrador';
}
