import {
  Entity, PrimaryGeneratedColumn, Column, OneToOne, JoinColumn, OneToMany, Unique,
} from 'typeorm';
import { Usuario } from 'src/modules/usuario/entities/usuario.entity';
import { Cancha } from 'src/modules/cancha/entities/cancha.entity';
import { ClubHorario } from './club.schedule.entity';

@Entity({ name: 'Club' })
@Unique('uq_club_usuario', ['idUsuario'])
export class Club {
  @PrimaryGeneratedColumn({ name: 'id_club' })
  id: number;

  @Column({ name: 'id_usuario' })
  idUsuario: number;

  @OneToOne(() => Usuario, (usuario) => usuario.club, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'id_usuario' })
  usuario: Usuario;

  @Column({ type: 'varchar', length: 255, name: 'nombre_club' })
  nombreClub: string;

  @Column({ type: 'varchar', length: 255, nullable: true })
  direccion?: string;

  @Column({ type: 'varchar', length: 50, name: 'telefono_contacto', nullable: true })
  telefonoContacto?: string;

  @Column({ type: 'decimal', precision: 10, scale: 2, name: 'precio_hora', nullable: true })
  precioHora?: string; // DECIMAL => string en TypeORM

  @Column({ type: 'text', name: 'reglas_basicas', nullable: true })
  reglasBasicas?: string;

  @OneToMany(() => Cancha, (cancha) => cancha.club)
  canchas: Cancha[];

  @OneToMany(() => ClubHorario, (horario) => horario.club)
  horarios: ClubHorario[];
}
