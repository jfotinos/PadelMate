import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule } from '@nestjs/config';
import { Club } from './entity/club.entity';

import { ClubService } from './service/club.service';
import { ClubController } from './controller/club.controller';
import { ClubRepository } from './repository/club.repository';
import { HorarioClub } from '../horarioClub/entity/horario-club.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Club, HorarioClub]), ConfigModule],
  providers: [ClubService, ClubRepository],
  controllers: [ClubController],
  exports: [ClubService],
})
export class ClubModule { }
