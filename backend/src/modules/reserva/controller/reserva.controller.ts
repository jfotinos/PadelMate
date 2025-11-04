// src/modules/reserva/controller/reserva.controller.ts
import { Controller, Get, UseGuards, Request } from '@nestjs/common';
import { JwtAuthGuard } from 'src/modules/guards/jwt-auth.guard';
import { DetalleTurnoService } from '../service/detalle-turno.service';

@Controller('reservas')
export class ReservaController {
    constructor(private readonly detalleTurnoService: DetalleTurnoService) { }

    @Get('proxima-reserva')
    @UseGuards(JwtAuthGuard)
    async getProximaReserva(@Request() req): Promise<any> {
        const userId = req.user.id;
        return this.detalleTurnoService.getProximaReserva(userId);
    }
}
