import { IsNotEmpty, IsOptional, IsString, Length } from 'class-validator';

export class CrearUsuariodto {
  @IsOptional()
  username: string;

  @IsOptional()
  email: string;

  @IsString()
  @IsNotEmpty()
  @Length(8, 30)
  password: string;
}
