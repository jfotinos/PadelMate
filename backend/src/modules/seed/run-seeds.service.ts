import { Injectable, Logger } from '@nestjs/common';
import { DataSource } from 'typeorm';
import { UsuarioSeed } from './usuario/usuario.seed';
import { ClubSeed } from './club/club.seed';
import { CanchaSeed } from './cancha/cancha.seed';
import { CiudadSeed } from './ciudad/ciudad.seed';
import { HorarioClubSeed } from './horario-club/horario-club.seed';
import { JugadorSeed } from './jugador/jugador.seed';

@Injectable()
export class RunSeedsService {
    private readonly logger = new Logger(RunSeedsService.name);

    constructor(private readonly dataSource: DataSource) { }

    async run() {
        this.logger.log('🚀 Ejecutando seeds...');
        await CiudadSeed.run(this.dataSource);
        await UsuarioSeed.run(this.dataSource);
        await ClubSeed.run(this.dataSource);
        await CanchaSeed.run(this.dataSource);
        await HorarioClubSeed.run(this.dataSource);
        await JugadorSeed.run(this.dataSource);
        this.logger.log('🎉 Seeds completados');
    }
}
