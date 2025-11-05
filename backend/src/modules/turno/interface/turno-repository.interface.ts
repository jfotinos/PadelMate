import { Turno, TipoTurno } from '../entity/turno.entity';

export interface ITurnoRepository {
  findAll(): Promise<Turno[]>;
  findOneById(id: number): Promise<Turno | null>;
  findByCanchaAndFecha(idCancha: number, fecha: string): Promise<Turno[]>;
  findByTipo(tipo: TipoTurno): Promise<Turno[]>;
  create(data: Partial<Turno>): Promise<Turno>;
  save(turno: Turno): Promise<Turno>;
  deleteById(id: number): Promise<void>;
}
