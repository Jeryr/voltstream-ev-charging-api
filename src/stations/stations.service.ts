import { Injectable } from '@nestjs/common';
import { Station, StationStatus } from './station.model';
import { v4 as uuid } from 'uuid';

@Injectable()
export class StationsService {
  private stations: Station[] = [];

  getAllStations(): Station[] {
    return this.stations;
  }

  createStation(title: string, description: string): Station {
    const station: Station = {
      id: uuid(),
      title,
      description,
      status: StationStatus.OPEN,
    };

    this.stations.push(station);
    return station;
  }
}
