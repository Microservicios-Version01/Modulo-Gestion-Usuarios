import { IsString, IsStrongPassword } from 'class-validator';

export class ChangePasswordDto {
  @IsString()
  id: string;

  @IsString()
  oldPassword: string;

  @IsString()
  @IsStrongPassword()
  newPassword: string;
}
