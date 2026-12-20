/// <reference types="jest" />

import { ZtmApiMapper } from "../ZtmApiMapper";
import type { ZtmDepartureDto } from "../../dto/ZtmDepartureDto";

describe("ZtmApiMapper", () => {
  test("generuje unikalne ID mimo duplikatów z API", () => {
    const dto: ZtmDepartureDto = {
      id: "TRIP_9981",
      routeId: 10177,
      headsign: "Brętowo PKM",
      theoreticalTime: "2026-10-15T12:10:00Z",
      delayInSeconds: 60,
    };

    const departures = [dto, dto].map(ZtmApiMapper.toDepartureEntity);

    expect(departures[0].id).not.toBe(departures[1].id);
    expect(departures[0].routeNumber.value).toBe("177");
    expect(departures[0].delay.seconds).toBe(60);
  });

  test("uzupełnia brakujące ID i nazwę przystanku", () => {
    const departure = ZtmApiMapper.toDepartureEntity(
      {
        routeId: 6,
        headsign: "Łostowice Świętokrzyska",
        theoreticalTime: "12:30",
      },
      0,
    );

    const stop = ZtmApiMapper.toStopEntity({
      stopId: 2072,
      stopName: null,
      stopDesc: null,
      stopLat: 54.352,
      stopLon: 18.646,
    });

    expect(departure.id).toBe("6-12:30-0");
    expect(stop.name).toBe("Przystanek #2072");
  });

  test("poprawnie mapuje współrzędne i numer słupka", () => {
    const stop = ZtmApiMapper.toStopEntity({
      stopId: "2072",
      stopName: "Dworzec Główny",
      subName: "01",
      stopLat: "54.352",
      stopLon: "18.646",
    });

    expect(stop.stopId).toBe(2072);
    expect(stop.subName).toBe("01");
    expect(stop.coordinates.latitude).toBe(54.352);
    expect(stop.coordinates.longitude).toBe(18.646);
  });

  test("odrzuca nieprawidłowe współrzędne", () => {
    expect(() =>
      ZtmApiMapper.toStopEntity({
        stopId: 2072,
        stopName: "Dworzec Główny",
        stopLat: 999,
        stopLon: 18.646,
      }),
    ).toThrow();
  });
});
