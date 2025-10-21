import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { HealthController } from './health.controller';
import { HealthService } from './health.service';

import { Usuario } from 'src/modules/usuario/entity/usuario.entity';
import { Jugador } from 'src/modules/jugador/entities/jugador.entity';
import { Club } from 'src/modules/club/entity/club.entity';

import { Cancha } from 'src/modules/cancha/entity/cancha.entity';
import { Turno } from 'src/modules/turno/entity/turno.entity';
import { DetalleTurno } from 'src/modules/reserva/entities/reserva.entity';
import { HorarioClub } from 'src/modules/horarioClub/entity/horario-club.entity';

@Module({
  imports: [TypeOrmModule.forFeature([
    Usuario, Jugador, Club, HorarioClub, Cancha, Turno, DetalleTurno,
  ])],
  controllers: [HealthController],
  providers: [HealthService],
})
export class HealthModule { }
