import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Club } from './entities/club.entity';
import { ClubHorario } from './entities/club.schedule.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Club, ClubHorario])],
  exports: [TypeOrmModule],
})
export class ClubModule {}