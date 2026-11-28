import { Controller, Get } from '@nestjs/common';
import { UserService } from './user.service.js';

@Controller('user')
export class UserController {
  constructor(private readonly service: UserService) { }

  @Get()
  getAll() {
    return this.service.getAllUsers()
  }
}