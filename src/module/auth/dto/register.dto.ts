import { ApiProperty } from "@nestjs/swagger"
import { IsEmail, IsInt, IsString } from "class-validator"

export class RegisterDto {
  @ApiProperty({ })
  @IsString()
  name: string

  @ApiProperty({ })
  @IsInt()
  age: number
  @ApiProperty({ })
  @IsString()
  @IsEmail()
  email: string

  @ApiProperty({ })
  @IsString()
  password?: string | undefined
}