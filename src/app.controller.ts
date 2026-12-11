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
  getTowns() {
    return this.appService.getTowns();
  }

  @Get('/towns/:id')
  getTownsSpecific(@Param('id') id: string) {
  return this.appService.getTownsSpecific(Number(id))
  };

  @Get('/poitypes')
  getPoiTypes(){
    return this.appService.getPoiTypes()
  }

}
