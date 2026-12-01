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

    const { email, password } = data

    const user = await this.prisma.user.findUnique({ where: { email } })
    if (!user) throw new NotFoundException("O'ldin royhatdan o'tish kerak chuchvara !")

    if (user.password) {
      const isValid = await bcrypt.compare(password, user.password)

      if (!isValid)
        throw new NotFoundException("O'ldin royhatdan o'tish kerak chuchvara !")

      return user
    } else {
      throw new NotFoundException('Google hali ulanmadi !?')
    }

  }


  async register(payload: RegisterDto) {

    const { email, name, age, password } = payload

    const user = await this.prisma.user.findUnique({ where: { email } })
    if (user) throw new ConflictException("Chuchvara")

    if (!password)
      throw new NotFoundException("parolni yubor !")

    let hash = await bcrypt.hash(password, 10)

    await this.prisma.user.create({
      data: { name, email, password: hash }
    })

    return { success: true, message: "Yaratildi !?" }
  }
}