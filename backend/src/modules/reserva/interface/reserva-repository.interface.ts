// src/modules/reserva/interface/reserva-repository.interface.ts

import { Reserva } from "../entities/reserva.entity";


export interface IReservaRepository {
  findAll(): Promise<Reserva[]>;
  findOneById(id: number): Promise<Reserva>;
  create(data: Partial<Reserva>): Promise<Reserva>;
  deleteById(id: number): Promise<void>;
}
