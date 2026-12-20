/// <reference types="jest" />

import { SqliteStopMapper } from "../SqliteStopMapper";

describe("SqliteStopMapper", () => {
  const row = {
    stop_id: 2072,
    name: "Dworzec Główny",
    sub_name: "01",
    lat: 54.352,
    lon: 18.646,
    notes: "Mój przystanek",
  };

  test("zamienia wiersz SQLite na encję Stop", () => {
    const stop = SqliteStopMapper.toEntity(row);

    expect(stop.stopId).toBe(2072);
    expect(stop.coordinates.latitude).toBe(54.352);
    expect(stop.coordinates.longitude).toBe(18.646);
    expect(stop.notes).toBe("Mój przystanek");
  });

  test("konwertuje encję z powrotem bez utraty danych", () => {
    const stop = SqliteStopMapper.toEntity(row);

    expect(SqliteStopMapper.toRow(stop)).toEqual(row);
  });
});
