import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity({ name: 'Ciudad' })
export class Ciudad {
  @PrimaryGeneratedColumn()
  idCiudad: number;

  @Column({ type: 'varchar', length: 100, unique: true })
  nombre: string;

  @Column({ type: 'varchar', length: 100, nullable: true })
  provincia?: string;

  @Column({ type: 'boolean', default: true })
  activo: boolean;
}
