/* eslint-disable @typescript-eslint/no-unsafe-call */
import { IsString, IsEmail, MinLength, MaxLength, IsOptional, IsObject } from 'class-validator';

export class CreateUserDto {
  @IsString()
  @MinLength(4)
  @MaxLength(30)
  name: string;

  @IsEmail()
  email: string;

  @IsString()
  @MinLength(8)
  password: string;

  @IsObject()
  avatar: {
    public_id: string;
    url: string;
  };

  @IsOptional()
  @IsString()
  role?: string;
}
