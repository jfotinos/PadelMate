import {
  Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn, Unique,
} from 'typeorm';
import { Jugador } from 'src/modules/jugador/entities/jugador.entity';
import { Turno } from 'src/modules/turno/entity/turno.entity';

export enum EstadoReserva {
  ACTIVA = 'activa',
  CANCELADA = 'cancelada',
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


  @Column({ type: 'int', name: 'id_jugador', nullable: true })
  idJugador: number | null;

  @ManyToOne(() => Jugador, (jugador) => jugador.reservas, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'id_jugador' })
  jugador?: Jugador;

  @Column({ type: 'int', nullable: true })
  slot?: number; 

  @Column({
    type: 'datetime',
    name: 'fecha_reserva',
    default: () => 'CURRENT_TIMESTAMP',
  })
  fechaReserva: Date;

  @Column({ type: 'enum', enum: EstadoReserva, default: EstadoReserva.ACTIVA })
  estado: EstadoReserva;
}
