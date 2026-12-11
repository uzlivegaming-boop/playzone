import { Module } from '@nestjs/common';
import { DatabaseModule } from './config/database/database.module.js';
import { AuthModule } from './module/auth/auth.module.js';
import { UserModule } from './module/user/user.module.js';
import { GameModule } from './module/game/game.module.js';

@Module({
  imports: [DatabaseModule, AuthModule, UserModule, GameModule]
})
export class AppModule { }