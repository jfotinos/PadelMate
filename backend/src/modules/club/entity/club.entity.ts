import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  OneToOne,
  JoinColumn,
  OneToMany,
  Unique,
} from 'typeorm';
import { Usuario } from 'src/modules/usuario/entity/usuario.entity';
import { Cancha } from 'src/modules/cancha/entity/cancha.entity';
import { ClubHorario } from './club.schedule.entity';

@Entity({ name: 'Club' })
@Unique('uq_club_usuario', ['idUsuario'])
export class Club {
  @PrimaryGeneratedColumn({ name: 'id_club' })
  id: number;

  @Column({ name: 'id_usuario', unique: true })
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

  @Column({ type: 'varchar', length: 100, name: 'imagen', default: 'https://tse2.mm.bing.net/th/id/OIP.pXYvbkOBO4EfQ6j8UclXawHaE8?pid=Api', nullable: true })
  imagen?: string;

  @Column({ type: 'varchar', length: 255, name: 'ciudad', nullable: false })
  ciudad: string;


  @Column({ type: 'text', name: 'reglas_basicas', nullable: true })
  reglasBasicas?: string;

  @OneToMany(() => Cancha, (cancha) => cancha.club)
  canchas: Cancha[];

  @OneToMany(() => ClubHorario, (horario) => horario.club)
  horarios: ClubHorario[];
}
