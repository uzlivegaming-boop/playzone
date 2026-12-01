import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService as NestJWTservice } from '@nestjs/jwt';
import { JwtPayload } from '../types/jwt.type.js'
@Injectable()
export class JwtService {
    constructor( private readonly jwt: NestJWTservice){}

    generateToken(data:JwtPayload): string {
        return this.jwt.sign(data)
    }

    verifyToken(token : string): JwtPayload{
        try {
            return this.jwt.verify(token)
        } catch (err) {
            throw new UnauthorizedException('Token noto\'g\'ri yoki vohti tugagan')            
        }
    }
}