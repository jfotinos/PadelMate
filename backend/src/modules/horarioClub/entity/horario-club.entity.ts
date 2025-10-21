import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { Club } from '../../club/entity/club.entity';

@Entity('Horario_Club', { schema: 'pvp_mvp' })
export class HorarioClub {
  @PrimaryGeneratedColumn({ name: 'id_horario' })
  idHorario: number;

  @Column({ name: 'id_club' })
  idClub: number;

  @ManyToOne(() => Club, (club) => club.horarios, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'id_club' })
  club: Club;

  @Column({
    name: 'dia_semana',
    type: 'enum',
    enum: ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo'],
  })
  diaSemana: string;

  @Column({ name: 'hora_inicio', type: 'time' })
  horaInicio: string;

  @Column({ name: 'hora_fin', type: 'time' })
  horaFin: string;

  @Column({ name: 'duracion_turno', type: 'int' })
  duracionTurno: number;

}
