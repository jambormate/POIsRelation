import { Controller, Get, Param, Render } from '@nestjs/common';
import { AppService } from './app.service.js';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  @Render('index')
  getHello() {
    return {
      title: 'My First NestJS App'
    }
  }

  @Get('/towns')
  getTowns(
    @Param('id') TownId: string,
  ){
    return this.appService.getTowns(Number(TownId));
  }
}
