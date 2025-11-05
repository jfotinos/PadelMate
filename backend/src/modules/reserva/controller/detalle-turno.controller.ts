// src/modules/reserva/controller/detalle-turno.controller.ts
import { Controller, Get, Post, Patch, Delete, Body, Param, ParseIntPipe, UseGuards, Request } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { CreateDetalleTurnoDto, UpdateEstadoDetalleDto, ResponseDetalleTurnoDto } from '../dto/reserva.dto';
import { DetalleTurnoService } from '../service/detalle-turno.service';
import { JwtAuthGuard } from 'src/modules/guards/jwt-auth.guard';

@Controller('detalle-turno')
export class DetalleTurnoController {
    constructor(private readonly detalleTurnoService: DetalleTurnoService) { }

    // Obtener un detalle por ID (solo dueño del turno o jugador de la solicitud)
    @Get(':id')
    // @UseGuards(AuthGuard('jwt'))
    @UseGuards(JwtAuthGuard)
    async getById(
        @Request() req,
        @Param('id', ParseIntPipe) id: number
    ): Promise<ResponseDetalleTurnoDto> {
        const userId = req.user.id;
        const detalle = await this.detalleTurnoService.getById(id, userId);
        return ResponseDetalleTurnoDto.fromEntity(detalle);
    }

    // Obtener todas las solicitudes de jugadores para un turno específico
    @Get('turno/:idTurno')
    // @UseGuards(AuthGuard('jwt'))
    @UseGuards(JwtAuthGuard)
    async getByTurno(@Param('idTurno', ParseIntPipe) idTurno: number): Promise<ResponseDetalleTurnoDto[]> {
        const detalles = await this.detalleTurnoService.getByTurnoId(idTurno);
        return detalles.map(d => ResponseDetalleTurnoDto.fromEntity(d));
    }

    // Obtener todos los detalles de un jugador (sus solicitudes a turnos)
    @Get('jugador/:idJugador')
    // @UseGuards(AuthGuard('jwt'))
    @UseGuards(JwtAuthGuard)
    async getByJugador(@Param('idJugador', ParseIntPipe) idJugador: number): Promise<ResponseDetalleTurnoDto[]> {
        const detalles = await this.detalleTurnoService.getByJugadorId(idJugador);
        return detalles.map(d => ResponseDetalleTurnoDto.fromEntity(d));
    }

    // Un jugador solicita unirse a un turno abierto
    @Post('solicitar')
    // @UseGuards(AuthGuard('jwt'))
    @UseGuards(JwtAuthGuard)
    async solicitarUnirse(@Request() req, @Body() dto: CreateDetalleTurnoDto): Promise<ResponseDetalleTurnoDto> {
        const detalle = await this.detalleTurnoService.solicitarUnirse(dto);
        return ResponseDetalleTurnoDto.fromEntity(detalle);
    }

    // El dueño del turno actualiza el estado de una solicitud
    @Patch(':id/estado')
    // @UseGuards(AuthGuard('jwt'))
    @UseGuards(JwtAuthGuard)
    async actualizarEstado(
        @Request() req,
        @Param('id', ParseIntPipe) id: number,
        @Body() dto: UpdateEstadoDetalleDto
    ): Promise<ResponseDetalleTurnoDto> {
        const userId = req.user.id; // id owner autenticado 
        const detalle = await this.detalleTurnoService.actualizarEstadoPorOwner(id, userId, dto);
        return ResponseDetalleTurnoDto.fromEntity(detalle);
    }

    // Un jugador cancela su propia solicitud
    @Patch(':id/cancelar')
    // @UseGuards(AuthGuard('jwt'))
    @UseGuards(JwtAuthGuard)
    async cancelarSolicitud(
        @Request() req,
        @Param('id', ParseIntPipe) id: number
    ): Promise<ResponseDetalleTurnoDto> {
        const userId = req.user.id; // id usuario autenticado (NO el id_jugador)
        const detalle = await this.detalleTurnoService.cancelarPorJugador(id, userId);
        return ResponseDetalleTurnoDto.fromEntity(detalle);
    }
}
