import { Controller, Get, UseGuards } from '@nestjs/common';
import { UserService } from './user.service.js';
import { AuthGuard } from '../../common/guard/auth.guard.js';

@Controller('user')
export class UserController {
  constructor(private readonly service: UserService) { }

  @UseGuards(AuthGuard)
  @Get()
  getAll() {
    return this.service.getAllUsers()
  }
}