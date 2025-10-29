import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { Usuario } from "../usuario/entity/usuario.entity";
import { Jugador } from "../jugador/entities/jugador.entity";
import { Club } from "../club/entity/club.entity";
import { ProfileService } from "./service/profile.service";
import { ProfileController } from "./controller/profile.controller";

import { ReservaModule } from '../reserva/reserva.module'; 
import { TurnoModule } from '../turno/turno.module'; 
import { JugadorModule } from '../jugador/jugador.module';

@Module({
    imports: [TypeOrmModule.forFeature([Usuario, Jugador, Club]),
    ReservaModule,
    TurnoModule,
    JugadorModule,
],
    providers: [ProfileService],
    controllers: [ProfileController],
})
export class ProfileModule {}