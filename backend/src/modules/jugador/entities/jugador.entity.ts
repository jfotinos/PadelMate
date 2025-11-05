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
import { DetalleTurno } from 'src/modules/reserva/entities/reserva.entity';

@Entity({ name: 'Jugador' })
@Unique('uq_jugador_usuario', ['idUsuario'])
export class Jugador {
  @PrimaryGeneratedColumn({ name: 'id_jugador' })
  id: number;

  @Column({ name: 'id_usuario', unique: true })
  idUsuario: number;

  @OneToOne(() => Usuario, (usuario) => usuario.jugador, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'id_usuario' })
  usuario: Usuario;

  @Column({ type: 'varchar', length: 255 })
  nombre: string;

  @Column({ type: 'varchar', length: 50, nullable: true })
  categoria?: string;

  @Column({ type: 'varchar', length: 50, nullable: true })
  posicion?: string;

  @Column({ type: 'varchar', length: 255, name: 'foto_perfil', nullable: true })
  fotoPerfil?: string;

  @Column({ type: 'varchar', length: 50, name: 'telefono', nullable: true })
  telefono?: string;

  @Column({ type: 'decimal', precision: 3, scale: 1, name: 'puntuacion', nullable: true })
  puntuacion?: number;

  @OneToMany(() => DetalleTurno, (detalle) => detalle.jugador)
  detalles: DetalleTurno[];
}
