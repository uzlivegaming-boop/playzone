import { Injectable } from '@nestjs/common';
import { DatabaseService } from '../../config/database/database.service.js';

@Injectable()
export class UserService {
  constructor(private readonly prisma: DatabaseService) { }

  getAllUsers() {
    const data = this.prisma.user.findMany({})
    return data
  }
}