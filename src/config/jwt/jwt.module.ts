import { Global, Module } from '@nestjs/common';
import { JwtService } from './jwt.service.js';
import { JwtModule as NestJwtModule } from '@nestjs/jwt';

@Global()
@Module({
  imports: [NestJwtModule.register({
    secret: 'AAMMUTI',
    signOptions: { expiresIn: '10m' }
  })],
  providers: [JwtService],
  exports: [JwtService]
})

export class JwtModule { }