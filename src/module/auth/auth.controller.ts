import { Body, Controller, Post } from '@nestjs/common';
import { AuthService } from './auth.service.js';
import { LoginDto } from './dto/login.dto.js';
import { RegisterDto } from './dto/regiseter.dto.js';

@Controller('auth')
export class AuthController {
  constructor(private readonly service: AuthService) { }

  @Post('login')
  async login(@Body() data: LoginDto) {
    return this.service.login(data)
  }

  @Post('register')
  async register(@Body() payload: RegisterDto) {
    return this.service.register(payload)
  }
}