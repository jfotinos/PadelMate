// src/modules/cancha/controller/cancha.controller.ts
import { Controller, Get, Param, ParseIntPipe, Post, Body, Delete, Patch } from '@nestjs/common';
import { CanchaService } from '../service/cancha.service';
import { Cancha } from '../entity/cancha.entity';

@Controller('api/cancha')
export class CanchaController {
    constructor(private readonly canchaService: CanchaService) { }

    @Get('all')
    async getAllCanchas(): Promise<Cancha[]> {
        return this.canchaService.getAll();
    }

    @Get(':id')
    async getCanchaById(@Param('id', ParseIntPipe) id: number): Promise<Cancha> {
        return this.canchaService.getById(id);
    }

    @Get('club/:idClub')
    async getCanchasByClub(@Param('idClub', ParseIntPipe) idClub: number): Promise<Cancha[]> {
        return this.canchaService.getByClub(idClub);
    }

    @Post('create')
    async createCancha(@Body() data: Partial<Cancha>): Promise<Cancha> {
        return this.canchaService.createCancha(data);
    }

    @Patch('update/:id')
    async updateCancha(@Param('id', ParseIntPipe) id: number, @Body() data: Partial<Cancha>): Promise<Cancha> {
        return this.canchaService.updateCancha(id, data);
    }

    @Delete('delete/:id')
    async deleteCancha(@Param('id', ParseIntPipe) id: number): Promise<void> {
        return this.canchaService.deleteCancha(id);
    }
}
