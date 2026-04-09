import {
  IsBoolean,
  IsEmail,
  IsIn,
  IsOptional,
  IsString,
  Length,
  Matches,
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
}
