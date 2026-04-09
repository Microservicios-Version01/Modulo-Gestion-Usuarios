import {
  IsString,
  IsOptional,
  IsNotEmpty,
  Length,
  Matches,
} from 'class-validator';
import { RegisterUserDto } from './register-user.dto';

export class RegisterAdminDto extends RegisterUserDto {
  @IsString()
  @IsNotEmpty()
  @Length(3, 80)
  @Matches(
    /^[a-zA-ZáéíóúÁÉÍÓÚàèìòùÀÈÌÒÙñÑüÜ]+(?:\s[a-zA-ZáéíóúÁÉÍÓÚàèìòùÀÈÌÒÙñÑüÜ]+){1,6}$/,
    {
      // ya le hice un testing al regex en esta pagina "https://regexr.com/"
      message:
        'El nombre completo solo puede contener letras y espacios simples (entre 2 y 7 palabras)',
    },
  )
  fullName: string;

  @IsString()
  @IsOptional()
  foto?: string;

  @IsString()
  @IsOptional()
  @Length(1, 3)
  edad?: string;

  @IsString()
  @IsOptional()
  cargo?: string;

  @IsString()
  @IsOptional()
  @Length(10, 15)
  telefono?: string;

  // @IsString()
  // @IsOptional()
  // departamento?: string;

  // @IsOptional()
  // @Type(() => permisosDTO)
  // permisos: Permiso[]; // muchos usuarios, pueden tener muchos permisos
}
