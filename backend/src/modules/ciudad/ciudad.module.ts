import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Ciudad } from './entity/ciudad.entity';
import { CiudadController } from './controller/ciudad.controller';
import { CiudadService } from './service/ciudad.service';
import { CiudadRepository } from './repository/ciudad.repository';

@Module({
  imports: [TypeOrmModule.forFeature([Ciudad])],
  controllers: [CiudadController],
  providers: [CiudadService, CiudadRepository],
  exports: [CiudadService],
})
export class CiudadModule { }
