export interface Station {
  id: string;
  title: string;
  description: string;
  status: StationStatus;
}

export enum StationStatus {
  OPEN = 'AVAILABLE',
  IN_PROGRESS = 'CHARGING IN PROGRESS',
  DONE = 'CHARGING DONE',
}
