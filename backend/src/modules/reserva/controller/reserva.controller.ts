// src/modules/reserva/controller/reserva.controller.ts
import { Controller, Get, Post, Delete, Body, Param, ParseIntPipe, UseGuards, Request } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { CreateReservaDto, ResponseReservaDto } from 'src/modules/reserva/dto/reserva.dto';


import { ReservaService } from 'src/modules/reserva/service/reserva.service';

@Controller('api/reserva')
export class ReservaController {
    constructor(private readonly reservaService: ReservaService) { }

    @Get('all')
    async getAll(): Promise<ResponseReservaDto[]> {
        const reservas = await this.reservaService.getAll();
        return reservas.map(r => ResponseReservaDto.fromEntity(r));
    }

    @Get(':id')
    async getById(@Param('id', ParseIntPipe) id: number): Promise<ResponseReservaDto> {
        const reserva = await this.reservaService.getById(id);
        return ResponseReservaDto.fromEntity(reserva);
    }

    @Post('create')
    @UseGuards(AuthGuard('jwt'))
    async create(@Request() req, @Body() dto: CreateReservaDto): Promise<ResponseReservaDto> {
        const reserva = await this.reservaService.createReserva(dto);
        return ResponseReservaDto.fromEntity(reserva);
    }

    @Delete(':id')
    @UseGuards(AuthGuard('jwt'))
    async delete(@Param('id', ParseIntPipe) id: number): Promise<{ message: string }> {
        await this.reservaService.deleteReserva(id);
        return { message: 'Reserva eliminada correctamente' };
    }
}
