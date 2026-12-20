import type { Departure } from "../../domain/entities/Departure";
import type { IDeparturesRepository } from "../../domain/repositories/IDeparturesRepository";
import { fetchDeparturesFromApi } from "./ZtmDeparturesClient";
import { ZtmApiMapper } from "./mappers/ZtmApiMapper";
export class ZtmDeparturesRepository implements IDeparturesRepository {
  async getDepartures(stopId: number): Promise<Departure[]> {
    const departures = await fetchDeparturesFromApi(stopId);
    return departures.map(ZtmApiMapper.toDepartureEntity);
  }
}
