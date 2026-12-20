import { Coordinates } from "../value-objects/Coordinates";

export class Stop {
  constructor(
    public readonly stopId: number,
    public readonly name: string,
    public readonly coordinates: Coordinates,
    public readonly subName?: string,
    public readonly notes: string | null = null,
  ) {
    if (!Number.isInteger(stopId) || stopId <= 0) {
      throw new Error("Nieprawidłowy identyfikator przystanku.");
    }

    if (!name.trim()) {
      throw new Error("Nazwa przystanku nie może być pusta.");
    }
  }

  public distanceToInMeters(target: Coordinates): number {
    return this.coordinates.distanceToInMeters(target);
  }

  public withNotes(notes: string | null): Stop {
    return new Stop(
      this.stopId,
      this.name,
      this.coordinates,
      this.subName,
      notes,
    );
  }
}
