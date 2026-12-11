import { Injectable } from '@nestjs/common';
import { PrismaService } from './prisma/prisma.service.js';

@Injectable()
export class AppService {
  constructor (private readonly db: PrismaService){}

  getTowns(TownId: number) {
    return this.db.town.findUnique({
      where: {
        id: TownId
      }
    });
  }

  getHello(): string {
    return 'Hello World!';
  }
}
