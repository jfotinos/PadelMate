// src/app.module.ts
import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import typeOrmConfig from './config/typeorm.config';

import { AppController } from './app.controller';

// Importing feature modules
import { UsuarioModule } from './modules/usuario/usuario.module';
import { JugadorModule } from './modules/jugador/jugador.module';
import { ClubModule } from './modules/club/club.module';
import { CanchaModule } from './modules/cancha/cancha.module';
import { TurnoModule } from './modules/turno/turno.module';
import { ReservaModule } from './modules/reserva/reserva.module';
import { HealthModule } from './health/health.module';
import { AuthModule } from './modules/login/auth.module';
import { SeedModule } from './modules/seed/seed.module';
import { CiudadModule } from './modules/ciudad/ciudad.module';
import { ProfileModule } from './modules/profile/profile.module';
import { AdminModule } from './modules/admin/admin.module';
import { HorarioClubModule } from './modules/horarioClub/horario-club.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),
    TypeOrmModule.forRoot(typeOrmConfig),

    HealthModule,

    UsuarioModule,
    JugadorModule,
    ClubModule,
    CanchaModule,
    TurnoModule,
    ReservaModule,
    AuthModule,
    SeedModule,
    CiudadModule,
    ProfileModule,
    AdminModule,
    HorarioClubModule
  ],
  controllers: [AppController],
  providers: [],
})
export class AppModule {
  constructor() {

  }
}
