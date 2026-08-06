import { IsNotEmpty, IsString, IsEmail, IsUUID, MinLength } from "class-validator";

export class CreateAdminDto {
  @IsNotEmpty()
  @IsString()
  name: string;

  @IsEmail()
  email: string;

  @IsNotEmpty()
  @IsString()
  phoneNumber: string;

  @IsNotEmpty()
  @IsUUID()
  organisationId: string;

  @IsNotEmpty()
  @MinLength(6)
  password: string;
}
