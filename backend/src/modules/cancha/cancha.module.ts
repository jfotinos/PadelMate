// src/modules/cancha/cancha.module.ts
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule } from '@nestjs/config';
import { Cancha } from './entity/cancha.entity';
import { Turno } from '../turno/entity/turno.entity';
import { CanchaRepository } from './repository/cancha.repository';
import { CanchaService } from './service/cancha.service';
import { CanchaController } from './controller/cancha.controller';
import { UsuarioModule } from '../usuario/usuario.module';
import { ClubModule } from '../club/club.module';

@Module({
  imports: [TypeOrmModule.forFeature([Cancha, Turno]), ConfigModule, UsuarioModule, ClubModule],
  providers: [CanchaService, CanchaRepository],
  controllers: [CanchaController],
  exports: [CanchaService], // <-- solo exporta el servicio
})
export class CanchaModule { }
