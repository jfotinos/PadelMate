import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import { Club } from './club.entity';

export enum DiaSemana {
  LUNES = 'Lunes',
  MARTES = 'Martes',
  MIERCOLES = 'Miércoles',
  JUEVES = 'Jueves',
  VIERNES = 'Viernes',
  SABADO = 'Sábado',
  DOMINGO = 'Domingo',
}

export enum TipoTurnoHorario {
  CERRADO = 'cerrado',
  ABIERTO = 'abierto',
}

@Entity({ name: 'Horario_Club' })
export class ClubHorario {
  @PrimaryGeneratedColumn({ name: 'id_horario' })
  id: number;

  @Column({ name: 'id_club' })
  idClub: number;

  @ManyToOne(() => Club, (club) => club.horarios, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'id_club' })
  club: Club;

  @Column({ type: 'enum', enum: DiaSemana, name: 'dia_semana' })
  diaSemana: DiaSemana;

  @Column({ type: 'time', name: 'hora_inicio' })
  horaInicio: string;

  @Column({ type: 'time', name: 'hora_fin' })
  horaFin: string;

  @Column({ type: 'int', name: 'duracion_turno' })
  duracionTurno: number; // minutos

  @Column({ type: 'enum', enum: TipoTurnoHorario, name: 'tipo_turno', default: TipoTurnoHorario.CERRADO })
  tipoTurno: TipoTurnoHorario;

  @Column({ type: 'int', name: 'slots', nullable: true })
  slots?: number; // para abiertos
}
