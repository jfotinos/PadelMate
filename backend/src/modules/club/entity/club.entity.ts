import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  OneToOne,
  JoinColumn,
  OneToMany,
  Unique,
  ManyToOne,
} from 'typeorm';
import { Usuario } from 'src/modules/usuario/entity/usuario.entity';
import { Cancha } from 'src/modules/cancha/entity/cancha.entity';
import { Ciudad } from 'src/modules/ciudad/entity/ciudad.entity';
import { HorarioClub } from 'src/modules/horarioClub/entity/horario-club.entity';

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

  @Column({ name: 'precio_base', nullable: true })
  precioBase?: number;

  @Column({
    type: 'varchar',
    length: 255,
    name: 'imagen',
    default: 'https://tse2.mm.bing.net/th/id/OIP.pXYvbkOBO4EfQ6j8UclXawHaE8?pid=Api',
    nullable: true,
  })
  imagen?: string;

  @ManyToOne(() => Ciudad, { eager: true, onDelete: 'SET NULL' })
  @JoinColumn({ name: 'idCiudad' })
  ciudad: Ciudad;

  @Column({ name: 'idCiudad', nullable: true })
  idCiudad?: number;

  @Column({ type: 'text', name: 'reglas_basicas', nullable: true })
  reglasBasicas?: string;

  @OneToMany(() => Cancha, (cancha) => cancha.club)
  canchas: Cancha[];

  @OneToMany(() => HorarioClub, (horario) => horario.club)
  horarios: HorarioClub[];
}
