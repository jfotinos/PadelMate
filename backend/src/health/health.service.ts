import { Injectable } from '@nestjs/common';
import { DataSource, Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';

import { Usuario } from 'src/modules/usuario/entity/usuario.entity';
import { Jugador } from 'src/modules/jugador/entities/jugador.entity';
import { Club } from 'src/modules/club/entity/club.entity';
import { HorarioClub } from 'src/modules/horarioClub/entity/horario-club.entity';
import { Cancha } from 'src/modules/cancha/entity/cancha.entity';
import { Turno } from 'src/modules/turno/entity/turno.entity';
import { DetalleTurno } from 'src/modules/reserva/entities/reserva.entity';

@Injectable()
export class HealthService {
  constructor(
    private readonly ds: DataSource,
    @InjectRepository(Usuario) private readonly usuarioRepo: Repository<Usuario>,
    @InjectRepository(Jugador) private readonly jugadorRepo: Repository<Jugador>,
    @InjectRepository(Club) private readonly clubRepo: Repository<Club>,
    @InjectRepository(HorarioClub) private readonly horarioRepo: Repository<HorarioClub>,
    @InjectRepository(Cancha) private readonly canchaRepo: Repository<Cancha>,
    @InjectRepository(Turno) private readonly turnoRepo: Repository<Turno>,
    @InjectRepository(DetalleTurno) private readonly detalleRepo: Repository<DetalleTurno>,
  ) { }

  async db() {
    // PING a la conexión
    await this.ds.query('SELECT 1');

    // Ver qué entidades cargó TypeORM
    const entities = this.ds.entityMetadatas.map(m => ({
      name: m.name, table: m.tableName,
    }));

    // Conteos básicos
    const [usuarios, jugadores, clubes, horarios, canchas, turnos, detalles] = await Promise.all([
      this.usuarioRepo.count(),
      this.jugadorRepo.count(),
      this.clubRepo.count(),
      this.horarioRepo.count(),
      this.canchaRepo.count(),
      this.turnoRepo.count(),
      this.detalleRepo.count(),
    ]);

    return {
      connected: true,
      entities,
      counts: { usuarios, jugadores, clubes, horarios, canchas, turnos, detalles },
    };
  }
}
