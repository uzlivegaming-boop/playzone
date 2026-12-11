import { Injectable } from '@nestjs/common';
import { DatabaseService } from '../../config/database/database.service.js';

@Injectable()
export class GameService {
  constructor(private readonly prisma: DatabaseService) {}

  // READ - barcha game'lar
  async getAllGames() {
    const data = await this.prisma.game.findMany({});

    // @ts-ignore
    return data.map((game) => ({
      ...game,
      id: game.id.toString(),
    }));
  }

  // READ - bitta game
  async getOneGame(id: string) {
    const data = await this.prisma.game.findUnique({
      where: {
        id: BigInt(id),
      },
    });

    if (!data) {
      return null;
    }

    return {
      ...data,
      id: data.id.toString(),
    };
  }

  // CREATE - game qo'shish
  async createGame(body: any) {
    const data = await this.prisma.game.create({
      data: {
        name: body.name,
        photo: body.photo,
        gameLink: body.gameLink,
        video: body.video,
        status: body.status,
      },
    });

    return {
      ...data,
      id: data.id.toString(),
    };
  }

  // UPDATE - game yangilash
  async updateGame(id: string, body: any) {
    const data = await this.prisma.game.update({
      where: {
        id: BigInt(id),
      },
      data: {
        name: body.name,
        photo: body.photo,
        gameLink: body.gameLink,
        video: body.video,
        status: body.status,
      },
    });

    return {
      ...data,
      id: data.id.toString(),
    };
  }

  // DELETE - game o'chirish
  async deleteGame(id: string) {
    const data = await this.prisma.game.delete({
      where: {
        id: BigInt(id),
      },
    });

    return {
      message: 'Game o‘chirildi',
      id: data.id.toString(),
    };
  }
}