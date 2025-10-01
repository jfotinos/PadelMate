import {
  Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn, OneToMany, Unique,
} from 'typeorm';
import { Club } from 'src/modules/club/entities/club.entity';
import { Turno } from 'src/modules/turno/entities/turno.entity';

@Entity({ name: 'Cancha' })
@Unique('uq_cancha_nombre', ['idClub', 'nombreCancha'])
export class Cancha {
  @PrimaryGeneratedColumn({ name: 'id_cancha' })
  id: number;

  @Column({ name: 'id_club' })
  idClub: number;

  @ManyToOne(() => Club, (club) => club.canchas, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'id_club' })
  club: Club;

  @Column({ type: 'varchar', length: 100, name: 'nombre_cancha' })
  nombreCancha: string;

  @Column({ type: 'varchar', length: 50, nullable: true })
  tipo?: string;

  @OneToMany(() => Turno, (turno) => turno.cancha)
  turnos: Turno[];
}
