import type { Stop } from "../../domain/entities/Stop";
import { getDatabase } from "./database";
import type { GeoBoundingBox } from "../../domain/value-objects/GeoBoundingBox";
import type { IStopRepository } from "../../domain/repositories/IStopRepository";
import type { SqliteStopRowDto } from "./dto/SqliteStopRowDto";
import { SqliteStopMapper } from "./mappers/SqliteStopMapper";

export async function saveStop(stop: Stop): Promise<void> {
  const db = await getDatabase();
  const row = SqliteStopMapper.toRow(stop);
  await db.runAsync(
    `INSERT INTO stops (stop_id, name, sub_name, lat, lon)
     VALUES (?, ?, ?, ?, ?)
     ON CONFLICT(stop_id) DO UPDATE SET
       name = excluded.name,
       sub_name = excluded.sub_name,
       lat = excluded.lat,
       lon = excluded.lon`,
    [row.stop_id, row.name, row.sub_name, row.lat, row.lon],
  );
}

export async function getStopById(stopId: number): Promise<Stop | null> {
  const db = await getDatabase();

  const row = await db.getFirstAsync<SqliteStopRowDto>(
    "SELECT * FROM stops WHERE stop_id = ?",
    [stopId],
  );

  if (!row) {
    return null;
  }

  return SqliteStopMapper.toEntity(row);
}

export async function saveStops(stops: Stop[]): Promise<void> {
  const db = await getDatabase();

  await db.withExclusiveTransactionAsync(async (tx) => {
    const statement = await tx.prepareAsync(`
      INSERT INTO stops (stop_id, name, sub_name, lat, lon)
      VALUES (?, ?, ?, ?, ?)
      ON CONFLICT(stop_id) DO UPDATE SET
        name = excluded.name,
        sub_name = excluded.sub_name,
        lat = excluded.lat,
        lon = excluded.lon
    `);

    try {
      for (const stop of stops) {
        const row = SqliteStopMapper.toRow(stop);

        await statement.executeAsync([
          row.stop_id,
          row.name,
          row.sub_name,
          row.lat,
          row.lon,
        ]);
      }
    } finally {
      await statement.finalizeAsync();
    }
  });
}

export async function countStoredStops(): Promise<number> {
  const db = await getDatabase();

  const result = await db.getFirstAsync<{ total: number }>(
    "SELECT COUNT(*) AS total FROM stops",
  );

  return result?.total ?? 0;
}
export async function searchStops(query: string): Promise<Stop[]> {
  const db = await getDatabase();

  const search = `%${query.trim()}%`;

  const rows = await db.getAllAsync<SqliteStopRowDto>(
    `SELECT stop_id, name, sub_name, lat, lon
     FROM stops
     WHERE name LIKE ? OR sub_name LIKE ?
     ORDER BY name, sub_name
     LIMIT 8`,
    [search, search],
  );

  return rows.map(SqliteStopMapper.toEntity);
}

export async function getStopsInBounds(
  bounds: GeoBoundingBox,
): Promise<Stop[]> {
  const { south, west, north, east } = bounds;

  const db = await getDatabase();

  const rows = await db.getAllAsync<SqliteStopRowDto>(
    `SELECT stop_id, name, sub_name, lat, lon
     FROM stops
     WHERE lat BETWEEN ? AND ?
       AND lon BETWEEN ? AND ?
     ORDER BY name`,
    [south, north, west, east],
  );

  return rows.map(SqliteStopMapper.toEntity);
}

export class SqliteStopRepository implements IStopRepository {
  async getById(stopId: number): Promise<Stop | null> {
    return getStopById(stopId);
  }

  async getInBounds(bounds: GeoBoundingBox): Promise<Stop[]> {
    return getStopsInBounds(bounds);
  }
  async search(query: string): Promise<Stop[]> {
    return searchStops(query);
  }

  async saveStops(stops: Stop[]): Promise<void> {
    await saveStops(stops);
  }

  async countStoredStops(): Promise<number> {
    return countStoredStops();
  }
}
