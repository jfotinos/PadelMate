import {
  Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn, Unique,
} from 'typeorm';
import { Jugador } from 'src/modules/jugador/entities/jugador.entity';
import { Turno } from 'src/modules/turno/entities/turno.entity';

export enum EstadoReserva {
  ACTIVA = 'activa',
  CANCELADA = 'cancelada',
}

export enum OrigenReserva {
  MANUAL = 'manual',
  JUGADOR = 'jugador',
}

@Entity({ name: 'Reserva' })
@Unique('uq_reserva_turno_slot', ['idTurno', 'slot'])
export class Reserva {
  @PrimaryGeneratedColumn({ name: 'id_reserva' })
  id: number;

  @Column({ name: 'id_turno' })
  idTurno: number;

  @ManyToOne(() => Turno, (turno) => turno.reservas, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'id_turno' })
  turno: Turno;

  @Column({ name: 'id_jugador', nullable: true })
  idJugador?: number;

  @ManyToOne(() => Jugador, (jugador) => jugador.reservas, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'id_jugador' })
  jugador?: Jugador;

  @Column({ type: 'int', nullable: true })
  slot?: number; // solo relevante si el turno es 'abierto'

  @Column({
    type: 'datetime',
    name: 'fecha_reserva',
    default: () => 'CURRENT_TIMESTAMP',
  })
  fechaReserva: Date;

  @Column({ type: 'enum', enum: EstadoReserva, default: EstadoReserva.ACTIVA })
  estado: EstadoReserva;

  @Column({ type: 'enum', enum: OrigenReserva })
  origen: OrigenReserva;
}
