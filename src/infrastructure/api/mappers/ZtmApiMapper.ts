import { Stop } from "../../../domain/entities/Stop";
import { Coordinates } from "../../../domain/value-objects/Coordinates";
import type { ZtmStopDto } from "../dto/ZtmStopDto";
import { Departure } from "../../../domain/entities/Departure";
import type { ZtmDepartureDto } from "../dto/ZtmDepartureDto";

export class ZtmApiMapper {
  public static toStopEntity(dto: ZtmStopDto): Stop {
    const name =
      dto.stopName?.trim() ||
      dto.stopDesc?.trim() ||
      `Przystanek #${dto.stopId}`;

    if (
      dto.stopLat == null ||
      dto.stopLon == null ||
      String(dto.stopLat).trim() === "" ||
      String(dto.stopLon).trim() === ""
    ) {
      throw new Error("Brak współrzędnych przystanku.");
    }

    return new Stop(
      Number(dto.stopId),
      name,
      new Coordinates(Number(dto.stopLat), Number(dto.stopLon)),
      dto.subName == null ? undefined : String(dto.subName),
    );
  }
  public static toDepartureEntity(
    dto: ZtmDepartureDto,
    index: number,
  ): Departure {
    const id = `${dto.id ?? dto.routeId}-${dto.theoreticalTime}-${index}`;

    return new Departure(
      id,
      dto.routeShortName || dto.routeId,
      dto.headsign,
      dto.theoreticalTime ?? "",
      dto.estimatedTime || undefined,
      dto.delayInSeconds ?? null,
    );
  }
}
