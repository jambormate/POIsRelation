import { Injectable } from '@nestjs/common';
import { PrismaService } from './prisma/prisma.service.js';

@Injectable()
export class AppService {

  constructor (private readonly db: PrismaService){}

  getTowns() {
    return this.db.town.findMany(
    );
  }

  getTownsSpecific(id: number) {
    return this.db.town.findUnique({
      where: { id },
      include: { pois: true },
    });
  }

    getPoiTypes() {
    return this.db.poiType.findMany()
  }

  getHello(): string {
    return 'Hello World!';
  }
}
