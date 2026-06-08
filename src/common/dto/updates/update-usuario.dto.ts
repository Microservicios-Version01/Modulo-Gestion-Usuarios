import {
  IsBoolean,
  IsEmail,
  IsInt,
  IsOptional,
  IsString,
  Length,
  Matches,
  Max,
  Min,
} from 'class-validator';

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

  @IsInt()
  @IsOptional()
  @Min(1)
  @Max(120)
  edad?: number;

  @IsString()
  @IsOptional()
  cargo?: string;

  @IsInt()
  @IsOptional()
  telefono?: number;
}
