// src/modules/cancha/controller/cancha.controller.ts
import { Controller, Get, Param, ParseIntPipe, Post, Body, Delete, Patch, HttpStatus, HttpException, Request, UseGuards } from '@nestjs/common';
import { CanchaService } from '../service/cancha.service';
import { Cancha } from '../entity/cancha.entity';
import { AuthGuard } from '@nestjs/passport';
@UseGuards(AuthGuard('jwt'))
@Controller('cancha')
export class CanchaController {
    constructor(private readonly canchaService: CanchaService) { }

    @Get('all')
    async getAllCanchas(): Promise<Cancha[]> {
        return this.canchaService.getAll();
    }


    @Get('user')
    async getByuser(@Request() req): Promise<any> {
        try {
            const userId = req.user?.id;

            return this.canchaService.getByUsuario(userId);
        } catch (error) {
            throw new HttpException(
                { message: 'Error al obtener canchas', details: error.message },
                HttpStatus.INTERNAL_SERVER_ERROR,
            );
        }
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
    async createCancha(@Request() req, @Body() data: any): Promise<any> {
        try {
            const userId = req.user?.id;
            return this.canchaService.createCancha(userId, data);
        } catch (error) {
            throw new HttpException(
                { message: 'Error al crear canchas', details: error.message },
                HttpStatus.INTERNAL_SERVER_ERROR,
            );
        }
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
