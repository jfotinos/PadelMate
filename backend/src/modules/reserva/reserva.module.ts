// src/modules/reserva/reserva.module.ts
import { Module, forwardRef } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DetalleTurno } from './entities/reserva.entity';
import { Jugador } from '../jugador/entities/jugador.entity';
import { DetalleTurnoService } from './service/detalle-turno.service';
import { DetalleTurnoRepository } from './repository/detalle-turno.repository';
import { DetalleTurnoController } from './controller/detalle-turno.controller';
import { ReservaController } from './controller/reserva.controller';
import { TurnoModule } from '../turno/turno.module';
import { JugadorModule } from '../jugador/jugador.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([DetalleTurno, Jugador]),
    forwardRef(() => TurnoModule),
    JugadorModule,
  ],
  providers: [DetalleTurnoService, DetalleTurnoRepository],
  controllers: [DetalleTurnoController, ReservaController],
  exports: [DetalleTurnoService],
})
export class ReservaModule { }