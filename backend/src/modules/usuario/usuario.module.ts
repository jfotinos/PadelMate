import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Usuario } from './entity/usuario.entity';
import { UsuarioService } from './service/usuario.service';
import { UsuarioRepository } from './repository/usuario.repository';
import { UsuarioController } from './controller/usuario.controller';
import { ConfigModule } from '@nestjs/config';

@Module({
  imports: [TypeOrmModule.forFeature([Usuario]), ConfigModule],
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
