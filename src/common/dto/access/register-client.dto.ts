import {
  IsString,
  IsNotEmpty,
  IsInt,
  IsOptional,
  Length,
  Matches,
  Max,
  Min,
} from 'class-validator';
import { RegisterUserDto } from './register-user.dto';

export class RegisterClientDto extends RegisterUserDto {
  @IsOptional()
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
  fullName?: string;

  @IsInt()
  @IsOptional()
  @Min(1)
  @Max(120)
  edad?: number;

  @IsString()
  @IsOptional()
  @Length(10, 15)
  telefono?: string;

  // @IsString()
  // @IsOptional()
  // google_id?: string;
}
