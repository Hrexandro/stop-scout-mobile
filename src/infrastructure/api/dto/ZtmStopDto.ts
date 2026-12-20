export interface ZtmStopDto {
  stopId: number | string;
  stopName?: string | null;
  stopDesc?: string | null;
  subName?: string | number | null;
  stopLat: number | string;
  stopLon: number | string;
  [key: string]: unknown;
}
