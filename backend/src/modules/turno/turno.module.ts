// src/modules/turno/turno.module.ts
import { forwardRef, Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Turno } from './entity/turno.entity';
import { TurnoService } from './service/turno.service';
import { TurnoRepository } from './repository/turno.repository';
import { CanchaModule } from '../cancha/cancha.module';
import { TurnoController } from './controller/turno.controller';
import { UsuarioModule } from '../usuario/usuario.module';
import { ReservaModule } from '../reserva/reserva.module';
import { JugadorModule } from '../jugador/jugador.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([Turno]),
    forwardRef(() => ReservaModule),
    CanchaModule,
    UsuarioModule,
    JugadorModule,
  ],
  controllers: [TurnoController],
  providers: [TurnoService, TurnoRepository],
  exports: [TurnoService],
})
export class TurnoModule { }
