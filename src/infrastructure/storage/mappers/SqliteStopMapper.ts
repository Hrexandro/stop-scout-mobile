import { Stop } from "../../../domain/entities/Stop";
import { Coordinates } from "../../../domain/value-objects/Coordinates";
import type { SqliteStopRowDto } from "../dto/SqliteStopRowDto";

export class SqliteStopMapper {
  public static toEntity(row: SqliteStopRowDto): Stop {
    return new Stop(
      row.stop_id,
      row.name,
      new Coordinates(row.lat, row.lon),
      row.sub_name ?? undefined,
      row.notes ?? null,
    );
  }

  public static toRow(stop: Stop): SqliteStopRowDto {
    return {
      stop_id: stop.stopId,
      name: stop.name,
      sub_name: stop.subName ?? null,
      lat: stop.coordinates.latitude,
      lon: stop.coordinates.longitude,
      notes: stop.notes,
    };
  }
}
