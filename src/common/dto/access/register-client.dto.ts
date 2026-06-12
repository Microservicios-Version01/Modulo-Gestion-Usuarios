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

  @IsInt()
  @IsOptional()
  @Min(100000000)
  @Max(999999999999999)
  telefono?: number;

  // @IsString()
  // @IsOptional()
  // google_id?: string;
}
