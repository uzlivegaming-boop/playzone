import { Module } from '@nestjs/common';
import { DatabaseModule } from '../../config/database/database.module.js';
import { AuthController } from './auth.controller.js';
import { AuthService } from './auth.service.js';
import { JwtModule } from '../../config/jwt/jwt.module.js';

@Module({
  imports: [DatabaseModule, JwtModule],
  controllers: [AuthController],
  providers: [AuthService]
})
export class AuthModule { }