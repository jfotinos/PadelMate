import {
  Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn, Unique,
} from 'typeorm';
import { Jugador } from 'src/modules/jugador/entities/jugador.entity';
import { Turno } from 'src/modules/turno/entity/turno.entity';

export enum EstadoDetalle {
  DISPONIBLE = 'disponible',
  SELECCIONADO = 'seleccionado',
  CANCELADO = 'cancelado',
  CONFIRMADO = 'confirmado',
}

@Entity({ name: 'Detalle_Turno' })
@Unique('uq_detalle_turno_jugador', ['idTurno', 'idJugador'])
export class DetalleTurno {
  @PrimaryGeneratedColumn({ name: 'id_detalle_turno' })
  id: number;

  @Column({ name: 'id_turno' })
  idTurno: number;

  @ManyToOne(() => Turno, (turno) => turno.detalles, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'id_turno' })
  turno: Turno;

  @Column({ type: 'int', name: 'id_jugador' })
  idJugador: number;

  @ManyToOne(() => Jugador, (jugador) => jugador.detalles, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'id_jugador' })
  jugador: Jugador;

  @Column({
    type: 'datetime',
    name: 'fecha_solicitud',
    default: () => 'CURRENT_TIMESTAMP',
  })
  fechaSolicitud: Date;

  @Column({ type: 'enum', enum: EstadoDetalle, default: EstadoDetalle.DISPONIBLE })
  estado: EstadoDetalle;
}
