import { Entity, PrimaryGeneratedColumn, Column, OneToOne } from 'typeorm';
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

  @Column({ type: 'varchar', length: 255, unique: true })
  email: string;

  @Column({ type: 'varchar', length: 255, name: 'contrasena' })
  contrasena: string;

  @Column({ type: 'enum', enum: UserRole, name: 'rol' })
  rol: UserRole;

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
