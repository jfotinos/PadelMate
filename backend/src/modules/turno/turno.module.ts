// src/modules/turno/turno.module.ts
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Turno } from './entity/turno.entity';
import { TurnoService } from './service/turno.service';
import { TurnoRepository } from './repository/turno.repository';
import { CanchaModule } from '../cancha/cancha.module';
import { TurnoController } from './controller/turno.controller';

@Module({
  imports: [
    TypeOrmModule.forFeature([Turno]),
    CanchaModule,
  ],
  controllers: [TurnoController],
  providers: [TurnoService, TurnoRepository],
  exports: [TurnoService],
})
export class TurnoModule { }
