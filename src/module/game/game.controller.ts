import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Param,
  Body,
} from '@nestjs/common';

import { GameService } from './game.service.js';

@Controller('games')
export class GameController {
  constructor(private readonly service: GameService) { }

  // Barcha game'lar
  @Get()
  getAll() {
    return this.service.getAllGames();
  }

  // Bitta game
  @Get(':id')
  getOne(@Param('id') id: string) {
    return this.service.getOneGame(id);
  }

  // Game qo'shish
  @Post()
  create(@Body() body: any) {
    return this.service.createGame(body);
  }

  // Game yangilash
  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body() body: any,
  ) {
    return this.service.updateGame(id, body);
  }

  // Game o'chirish
  @Delete(':id')
  delete(@Param('id') id: string) {
    return this.service.deleteGame(id);
  }
}