import { Injectable } from '@nestjs/common';

@Injectable()
export class StationsService {
  private stations = [];

  getAllStations() {
    return this.stations;
  }
}
