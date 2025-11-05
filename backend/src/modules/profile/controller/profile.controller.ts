import {
  Body,
  Controller,
  Get,
  Patch,
  Req,
  UseGuards,
  NotFoundException,
  UnauthorizedException,
} from '@nestjs/common';
import { ProfileService } from '../service/profile.service';
import { AuthGuard } from '@nestjs/passport';
import { UpdateProfileDto } from '../dto/update-profile.dto';
import { JwtAuthGuard } from '../../guards/jwt-auth.guard';

//
import { JugadorService } from '../../jugador/service/jugador.service';
import { DetalleTurnoService } from '../../reserva/service/detalle-turno.service';
import { TurnoService } from '../../turno/service/turno.service';
import { ResponseDetalleTurnoDto } from '../../reserva/dto/reserva.dto';
import { Turno, TipoTurno } from '../../turno/entity/turno.entity';
import { UserRole } from 'src/modules/usuario/entity/usuario.entity';

@Controller('profile')
@UseGuards(JwtAuthGuard)
export class ProfileController {
  constructor(
    private readonly service: ProfileService,
    private readonly jugadorService: JugadorService,
    private readonly detalleTurnoService: DetalleTurnoService,
    private readonly turnoService: TurnoService,
  ) {}

  @Get('me')
  getMyProfile(@Req() req: any) {
    const userId: number = req.user.id;
    return this.service.getMe(userId);
  }

  @Patch('me')
  updateMyProfile(@Req() req: any, @Body() dto: UpdateProfileDto) {
    const userId: number = req.user.id;
    return this.service.updateMe(userId, dto);
  }

  @Get('me/reservas') // para JUGADORES
  async getMyReservas(@Req() req: any): Promise<ResponseDetalleTurnoDto[]> {
    const userId = req.user.id;
    const profile = await this.service.getMe(userId);

    if (profile.rol !== UserRole.JUGADOR || !profile.idJugador) {
      throw new UnauthorizedException('Esta ruta es solo para jugadores');
    }

    const detalles = await this.detalleTurnoService.getByJugadorId(
      profile.idJugador,
    );
    return detalles.map((d) => ResponseDetalleTurnoDto.fromEntity(d));
  }

  @Get('me/turnos')
  async getMyClubTurnos(@Req() req: any): Promise<Turno[]> {
    const userId = req.user.id;
    const profile = await this.service.getMe(userId); 

    if (profile.rol !== UserRole.CLUB || !profile.idClub) {
      throw new UnauthorizedException('Esta ruta es solo para clubes');
    }

    const turnos = await this.turnoService.getTurnosByClubId(profile.idClub);
    return turnos;
  }

  // --- PARA RESERVAS PROPIAS ---
  @Get('me/turnos-propios') // (Reservas propias 'cerradas')
  async getMyTurnosPropios(@Req() req: any): Promise<any[]> { 
    const userId = req.user.id;
    const profile = await this.service.getMe(userId);

    if (profile.rol !== UserRole.JUGADOR) {
        throw new UnauthorizedException('Esta ruta es solo para jugadores');
    }

    // Toma el idUsuario del token para buscar en la tabla Turno
    const turnos = await this.turnoService.getTurnosCerradosByUsuario(userId);
    return turnos.map(turno => ({
      ...turno,
      owner: turno.jugador ? {
        id: turno.jugador.id,
        nombre: turno.jugador.nombre,
        tipo: 'jugador'
      } : turno.club ? {
        id: turno.club.id,
        nombre: turno.club.nombreClub,
        tipo: 'club'
      } : undefined,
      jugador: undefined,
      club: undefined
    }));
  }
}
