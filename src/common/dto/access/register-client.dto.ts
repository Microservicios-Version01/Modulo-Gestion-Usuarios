import {
  IsString,
  IsNotEmpty,
  Matches,
  Length,
  IsOptional,
} from 'class-validator';
import { RegisterUserDto } from './register-user.dto';

export class RegisterClientDto extends RegisterUserDto {
  @IsString()
  @IsOptional()
  @Length(3, 80)
  @Matches(
    /^[a-zA-ZáéíóúÁÉÍÓÚàèìòùÀÈÌÒÙñÑüÜ]+(?:\s[a-zA-ZáéíóúÁÉÍÓÚàèìòùÀÈÌÒÙñÑüÜ]+){1,6}$/,
    {
      // ya le hice un testing al regex en esta pagina "https://regexr.com/"
      message:
        'El nombre completo solo puede contener letras y espacios simples (entre 2 y 7 palabras)',
    },
  )
  fullName?: string;

  @IsString()
  @IsOptional()
  foto?: string;

  @IsString()
  @IsOptional()
  @Length(1, 3)
  edad?: string;

  @IsString()
  @IsOptional()
  @Length(10, 15)
  telefono?: string;

  // @IsString()
  // @IsOptional()
  // google_id?: string;
}
