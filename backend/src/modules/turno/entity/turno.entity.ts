import {
  Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn, OneToMany, Unique,
} from 'typeorm';
import { Cancha } from 'src/modules/cancha/entity/cancha.entity';
import { DetalleTurno } from 'src/modules/reserva/entities/reserva.entity';
import { Jugador } from 'src/modules/jugador/entities/jugador.entity';
import { Club } from 'src/modules/club/entity/club.entity';

export enum TipoTurno {
  CERRADO = 'cerrado',
  ABIERTO = 'abierto',
}

@Entity({ name: 'Turno' })
@Unique('uq_turno_disponibilidad', ['idCancha', 'fecha', 'horaInicio'])
export class Turno {
  @PrimaryGeneratedColumn({ name: 'id_turno' })
  id: number;

  @Column({ name: 'id_cancha' })
  idCancha: number;

  @ManyToOne(() => Cancha, (cancha) => cancha.turnos, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'id_cancha' })
  cancha: Cancha;

  @Column({ type: 'date' })
  fecha: string; // YYYY-MM-DD

  @Column({ type: 'time', name: 'hora_inicio' })
  horaInicio: string;

  @Column({ type: 'time', name: 'hora_fin' })
  horaFin: string;

  @Column({ type: 'enum', enum: TipoTurno, default: TipoTurno.CERRADO })
  tipo: TipoTurno;

  @Column({ type: 'int', name: 'slots_total', default: 4 })
  slotsTotal: number;

  @Column({ type: 'int', name: 'id_usuario' })
  idUsuario: number;

  @ManyToOne(() => Jugador, { nullable: true, createForeignKeyConstraints: false })
  @JoinColumn({ 
    name: 'id_usuario', 
    referencedColumnName: 'idUsuario'
  })
  jugador?: Jugador;

  @ManyToOne(() => Club, { nullable: true, createForeignKeyConstraints: false })
  @JoinColumn({ 
    name: 'id_usuario', 
    referencedColumnName: 'idUsuario'
  })
  club?: Club;

  @OneToMany(() => DetalleTurno, (detalle) => detalle.turno)
  detalles: DetalleTurno[];
}
