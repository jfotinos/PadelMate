// src/modules/reserva/interface/detalle-turno-repository.interface.ts

import { DetalleTurno, EstadoDetalle } from "../entities/reserva.entity";

export interface IDetalleTurnoRepository {
  findAll(): Promise<DetalleTurno[]>;
  findOneById(id: number): Promise<DetalleTurno>;
  findByTurnoId(idTurno: number): Promise<DetalleTurno[]>;
  findByJugadorId(idJugador: number): Promise<DetalleTurno[]>;
  countSeleccionadosByTurno(idTurno: number): Promise<number>;
  existeJugadorEnTurno(idTurno: number, idJugador: number): Promise<boolean>;
  create(data: Partial<DetalleTurno>): Promise<DetalleTurno>;
  updateEstado(id: number, estado: EstadoDetalle): Promise<DetalleTurno>;
  deleteById(id: number): Promise<void>;

  // createDetalleTurno(data: {
  //   id_turno: number;
  //   id_jugador: number;
  //   fecha_solicitud?: Date;
  //   estado?: EstadoDetalle;
  // }): Promise<void>;
}
