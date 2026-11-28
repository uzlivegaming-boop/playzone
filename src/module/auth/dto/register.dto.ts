import { IsEmail, IsInt, IsString } from "class-validator"

export class RegisterDto {

  @IsString()
  name: string

  @IsInt()
  age: number

  @IsString()
  @IsEmail()
  email: string

  @IsString()
  password?: string | undefined
}