import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import bcrypt from "bcrypt";
import { DatabaseService } from '../../config/database/database.service.js';
import { LoginDto } from './dto/login.dto.js';
import { RegisterDto } from './dto/register.dto.js';
import { JwtService } from '../../config/jwt/jwt.service.js';


@Injectable()
export class AuthService {
  constructor(private readonly prisma: DatabaseService, private readonly jwt: JwtService) { }

  async login(data: LoginDto) {
    const { email, password } = data;

    const user = await this.prisma.user.findUnique({
      where: { email },
    });

    if (!user) {
      throw new NotFoundException('Foydalanuvchi topilmadi');
    }

    const isValid = await bcrypt.compare(password, user.password);

    if (!isValid) {
      throw new NotFoundException('Email yoki parol noto‘g‘ri');
    }

    const token = this.jwt.generateToken({
      id: Number(user.id),
      name: user.name,
      role: user.role as any,
    });

    return {
      success: true,
      message: 'Login muvaffaqiyatli',
      token,
      user: {
        id: user.id.toString(),
        name: user.name,
        email: user.email,
        role: user.role,
      },
    };
  }


  async register(payload: RegisterDto) {
    const { email, name, password } = payload;

    const oldUser = await this.prisma.user.findUnique({
      where: { email },
    });

    if (oldUser) {
      throw new ConflictException('Bu email oldin ro‘yxatdan o‘tgan');
    }

    if (!password) {
      throw new NotFoundException('Parolni yuboring');
    }

    const hash = await bcrypt.hash(password, 10);

    const user = await this.prisma.user.create({
      data: {
        name,
        email,
        password: hash,
      },
    });

    const token = this.jwt.generateToken({
      id: Number(user.id),
      name: user.name,
      role: user.role as any,
    });

    return {
      success: true,
      message: 'Register muvaffaqiyatli',
      token,
      user: {
        id: user.id.toString(),
        name: user.name,
        email: user.email,
        role: user.role,
      },
    };
  }
}