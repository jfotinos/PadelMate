import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Usuario } from './entity/usuario.entity';
import { UsuarioService } from './service/usuario.service';
import { UsuarioRepository } from './repository/usuario.repository';
import { UsuarioController } from './controller/usuario.controller';
import { ConfigModule } from '@nestjs/config';
import { Jugador } from '../jugador/entities/jugador.entity';
import { Club } from '../club/entity/club.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Usuario, Jugador, Club]), ConfigModule],
  providers: [
    UsuarioService,
    {
      provide: 'IUsuarioRepository',
      useClass: UsuarioRepository,
    },
  ],
  controllers: [UsuarioController],
  exports: [UsuarioService],
})
export class UsuarioModule { }
