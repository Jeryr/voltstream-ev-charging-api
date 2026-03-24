import { Body, Controller, Get, Post } from '@nestjs/common';
import type { Station } from './station.model';
import { StationsService } from './stations.service';
import { log } from 'console';

@Controller('stations')
export class StationsController {
  constructor(private stationsService: StationsService) {}

  @Get()
  getAllStations(): Station[] {
    return this.stationsService.getAllStations();
  }

  @Post()
  createStation(
    @Body('title') title: string,
    @Body('description') description: string,
  ): Station {
    return this.stationsService.createStation(title, description);
  }
}
