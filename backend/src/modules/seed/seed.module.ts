// src/modules/seed/seed.module.ts
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Usuario } from '../usuario/entity/usuario.entity';
import { RunSeedsService } from './run-seeds.service';
import { UsuarioRepository } from '../usuario/repository/usuario.repository';
import { UsuarioService } from '../usuario/service/usuario.service';

@Module({
    imports: [
        TypeOrmModule.forFeature([Usuario]), // usamos la misma entity que UsuarioModule
    ],
    providers: [
        RunSeedsService,
        UsuarioService,
        {
            provide: 'IUsuarioRepository',
            useClass: UsuarioRepository,
        },
    ],
    exports: [RunSeedsService],
})
export class SeedModule { }
