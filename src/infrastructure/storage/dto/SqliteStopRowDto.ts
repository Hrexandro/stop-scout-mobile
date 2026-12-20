export interface SqliteStopRowDto {
  stop_id: number;
  name: string;
  sub_name: string | null;
  lat: number;
  lon: number;
  notes?: string | null;
}
