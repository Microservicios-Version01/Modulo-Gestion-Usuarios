import {
  IsString,
  IsNotEmpty,
  Matches,
  Length,
  IsEmail,
  IsOptional,
  IsArray,
  IsNumber,
} from 'class-validator';
import { CrearUsuariodto } from './create-usuario.dto';

export class CreateClienteDto extends CrearUsuariodto {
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

  // @IsString()
  // @IsOptional()
  // foto?: string;

  @IsString()
  @IsNotEmpty()
  @Length(1, 3)
  edad: string;

  @IsString()
  @IsOptional()
  google_id?: string;
}
