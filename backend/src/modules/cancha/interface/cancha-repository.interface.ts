// src/modules/cancha/interface/cancha-repository.interface.ts
import { Cancha } from '../entity/cancha.entity';

export interface ICanchaRepository {
  findAll(): Promise<Cancha[]>;
  findOneById(id: number): Promise<Cancha | null>;
  findByClubId(idClub: number): Promise<Cancha[]>;
  create(data: Partial<Cancha>): Promise<Cancha>;
  save(cancha: Cancha): Promise<Cancha>;
  deleteById(id: number): Promise<void>;
}
