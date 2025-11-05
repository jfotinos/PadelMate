import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  OneToOne,
} from 'typeorm';
import { IsEmail, IsEnum, IsOptional, IsString } from 'class-validator';
import { Club } from 'src/modules/club/entity/club.entity';
import { Jugador } from 'src/modules/jugador/entities/jugador.entity';
import { Exclude } from 'class-transformer';

export enum UserRole {
  JUGADOR = 'jugador',
  CLUB = 'club',
  ADMIN = 'admin',
}

@Entity({ name: 'Usuario' })
export class Usuario {
  @PrimaryGeneratedColumn({ name: 'id_usuario' })
  id: number;

  @Column({ type: 'varchar', length: 255, nullable: true })
  @IsOptional()
  @IsString()
  nombre?: string;

  @Column({ type: 'varchar', length: 100, unique: false, nullable: true })
  @IsOptional()
  @IsString()
  usuario?: string;

  @Column({ type: 'varchar', length: 255, unique: true })
  @IsEmail()
  email: string;

  @Exclude()
  @Column({ type: 'varchar', length: 255, name: 'contrasena' })
  @IsString()
  password: string;

  @Exclude()
  @Column({ type: 'varchar', length: 255, nullable: true })
  @IsOptional()
  refreshToken?: string | null;

  @Column({ type: 'enum', enum: UserRole, name: 'rol' })
  @IsEnum(UserRole)
  rol: UserRole;

  @CreateDateColumn({ name: 'created_at', type: 'datetime' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at', type: 'datetime' })
  updatedAt: Date;

  @Column({ type: 'boolean', default: false })
  baneado: boolean;

  // Relaciones 1:1
  @OneToOne(() => Jugador, (jugador) => jugador.usuario)
  jugador?: Jugador;

  @OneToOne(() => Club, (club) => club.usuario)
  club?: Club;
}
