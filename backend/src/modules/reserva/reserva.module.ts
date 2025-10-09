// src/modules/reserva/reserva.module.ts
import { Module, forwardRef } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Reserva } from './entities/reserva.entity';
import { ReservaService } from './service/reserva.service';
import { ReservaRepository } from './repository/reserva.repository';
import { ReservaController } from './controller/reserva.controller';
import { TurnoModule } from '../turno/turno.module';
import { JugadorModule } from '../jugador/jugador.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([Reserva]),
    forwardRef(() => TurnoModule), // evita circular dependency
    JugadorModule,
  ],
  providers: [ReservaService, ReservaRepository],
  controllers: [ReservaController],
  exports: [ReservaService], // <-- solo exporta el servicio
})
export class ReservaModule { }
