import type { ZtmDepartureDto } from "./dto/ZtmDepartureDto";

export async function fetchDeparturesFromApi(
  stopId: number,
): Promise<ZtmDepartureDto[]> {
  if (!Number.isInteger(stopId) || stopId <= 0) {
    throw new Error("Nieprawidłowy identyfikator przystanku.");
  }

  const url = `https://ckan2.multimediagdansk.pl/departures?stopId=${stopId}`;

  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(`Błąd API ZTM: ${response.status}`);
  }

  const body = await response.text();

  if (!body.trim()) {
    return [];
  }

  const data: unknown = JSON.parse(body);

  if (
    typeof data !== "object" ||
    data === null ||
    !("departures" in data) ||
    !Array.isArray(data.departures)
  ) {
    throw new Error("Nieprawidłowa struktura odjazdów ZTM.");
  }

  return data.departures as ZtmDepartureDto[];
}
