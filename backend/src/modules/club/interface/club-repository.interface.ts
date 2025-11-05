import { ResponseClubDto } from '../dto/club.dto';
import { Club } from '../entity/club.entity';

export interface IClubRepository {
  findAll(): Promise<Club[]>;

  findOneById(id: number): Promise<Club | null>;

  findByUsuarioId(idUsuario: number): Promise<ResponseClubDto | null>;

  create(data: Partial<Club>): Promise<Club>;

  save(club: Club): Promise<Club>;

  deleteById(id: number): Promise<void>;
}
