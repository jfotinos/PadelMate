import { Club } from '../entity/club.entity';

export interface IClubRepository {
  findAll(): Promise<Club[]>;

  findOneById(id: number): Promise<Club | null>;

  findByUsuarioId(idUsuario: number): Promise<Club | null>;

  create(data: Partial<Club>): Promise<Club>;

  save(club: Club): Promise<Club>;

  deleteById(id: number): Promise<void>;
}
