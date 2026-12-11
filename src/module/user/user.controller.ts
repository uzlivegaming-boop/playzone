import { Controller, Get, UseGuards } from '@nestjs/common';
import { UserService } from './user.service.js';
import { AuthGuard } from '../../common/guard/auth.guard.js';
import { ApiOperation } from '@nestjs/swagger';
import { UserRole } from '../../config/types/userRole.type.js';

@Controller('user')
export class UserController {
  constructor(private readonly service: UserService) { }

    @ApiOperation({ summary: `${UserRole.ADMIN}` })
  
  @UseGuards(AuthGuard)
  @Get()
  getAll() {
    return this.service.getAllUsers()
  }
}