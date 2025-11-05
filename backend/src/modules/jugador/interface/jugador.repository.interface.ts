import { Jugador } from '../entities/jugador.entity';
import { ResponseJugadorDto } from '../dto/jugador.dto';

export interface IJugadorRepository {

  findAll(): Promise<Jugador[]>;

  findOneById(id: number): Promise<Jugador | null>;

  findByUsuarioId(idUsuario: number): Promise<ResponseJugadorDto | null>;

  create(data: Partial<Jugador>): Promise<Jugador>;

  save(jugador: Jugador): Promise<Jugador>;

  updateJugador(id: number, updateData: Partial<Jugador>): Promise<Jugador>;

  deleteById(id: number): Promise<void>;
}
