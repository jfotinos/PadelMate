import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule } from '@nestjs/config';
import { Jugador } from './entities/jugador.entity';

import { JugadorService } from './service/jugador.service';
import { JugadorController } from './controller/jugador.controller';
import { JugadorRepository } from './repository/jugador.repository';

@Module({
  imports: [TypeOrmModule.forFeature([Jugador]), ConfigModule],
  providers: [JugadorService, JugadorRepository],
  controllers: [JugadorController],
  exports: [JugadorService],
})
export class JugadorModule {}