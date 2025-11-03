import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { HorarioClub } from './entity/horario-club.entity';
import { HorarioClubService } from './service/horario-club.service';
import { HorarioClubRepository } from './repository/horario-club.repository';
import { HorarioClubController } from './controller/horario-club.controller';
import { ClubModule } from '../club/club.module';
import { UsuarioModule } from '../usuario/usuario.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([HorarioClub]),
    ClubModule,
    UsuarioModule,
    
  ],
  controllers: [HorarioClubController],
  providers: [HorarioClubService, HorarioClubRepository],
  exports: [HorarioClubService],
})
export class HorarioClubModule { }
