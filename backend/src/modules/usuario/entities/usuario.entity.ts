import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  OneToOne,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';
import { Jugador } from 'src/modules/jugador/entities/jugador.entity';
import { Club } from 'src/modules/club/entities/club.entity';

export enum UserRole {
  JUGADOR = 'jugador',
  CLUB = 'club',
  ADMIN = 'admin',
}

@Entity({ name: 'Usuario' })
export class Usuario {
  @PrimaryGeneratedColumn({ name: 'id_usuario' })
  id: number;

  @Column({ type: 'varchar', length: 255 })
  nombre: string;

  @Column({ type: 'varchar', length: 100, unique: true })
  usuario: string;

  @Column({ type: 'varchar', length: 255, unique: true })
  email: string;

  @Column({ type: 'varchar', length: 255, name: 'contrasena' })
  password: string;

  @Column({ type: 'varchar', length: 255, nullable: true })
  refreshToken: string | null;

  @Column({ type: 'enum', enum: UserRole, name: 'rol' })
  rol: UserRole;

  @CreateDateColumn({ name: 'created_at', type: 'datetime' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at', type: 'datetime' })
  updatedAt: Date;

  @Column({
    type: 'datetime',
    name: 'fecha_registro',
    default: () => 'CURRENT_TIMESTAMP',
  })
  fechaRegistro: Date;

  @OneToOne(() => Jugador, (jugador) => jugador.usuario)
  jugador?: Jugador;

  @OneToOne(() => Club, (club) => club.usuario)
  club?: Club;
}
