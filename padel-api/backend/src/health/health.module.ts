import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { HealthController } from './health.controller';
import { HealthService } from './health.service';

import { Usuario } from 'src/modules/usuario/entities/usuario.entity';
import { Jugador } from 'src/modules/jugador/entities/jugador.entity';
import { Club } from 'src/modules/club/entities/club.entity';
import { ClubHorario } from 'src/modules/club/entities/club.schedule.entity';
import { Cancha } from 'src/modules/cancha/entities/cancha.entity';
import { Turno } from 'src/modules/turno/entities/turno.entity';
import { Reserva } from 'src/modules/reserva/entities/reserva.entity';

@Module({
  imports: [TypeOrmModule.forFeature([
    Usuario, Jugador, Club, ClubHorario, Cancha, Turno, Reserva,
  ])],
  controllers: [HealthController],
  providers: [HealthService],
})
export class HealthModule {}
