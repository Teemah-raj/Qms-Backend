import { IsEmail, IsNotEmpty, IsString, MinLength } from 'class-validator';

export class RegisterDto {
  @IsNotEmpty()
  @IsString()
  organisationName: string;

  @IsEmail()
  organisationEmail: string;

  @IsNotEmpty()
  @IsString()
  organisationPhoneNumber: string;

  @IsNotEmpty()
  @IsString()
  adminName: string;

  @IsEmail()
  adminEmail: string;

  @IsNotEmpty()
  @IsString()
  adminPhoneNumber: string;

  @IsNotEmpty()
  @MinLength(6)
  password: string;
}