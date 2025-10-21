import {
    Controller,
    Get,
    Post,
    Put,
    Delete,
    Param,
    Body,
    ParseIntPipe,
} from '@nestjs/common';
import { HorarioClubService } from '../service/horario-club.service';
import { HorarioClubInterface } from '../interface/horario-club-repository.interface';

@Controller('horario-club')
export class HorarioClubController {
    constructor(private readonly horarioClubService: HorarioClubService) { }

    @Get()
    async getAll() {
        return await this.horarioClubService.findAll();
    }

    @Get(':id')
    async getById(@Param('id', ParseIntPipe) id: number) {
        return await this.horarioClubService.findById(id);
    }

    @Get('club/:idClub')
    async getByClub(@Param('idClub', ParseIntPipe) idClub: number) {
        return await this.horarioClubService.findByClub(idClub);
    }

    @Post()
    async create(@Body() data: HorarioClubInterface) {
        return await this.horarioClubService.create(data);
    }

    @Put(':id')
    async update(@Param('id', ParseIntPipe) id: number, @Body() data: Partial<HorarioClubInterface>) {
        return await this.horarioClubService.update(id, data);
    }

    @Delete(':id')
    async delete(@Param('id', ParseIntPipe) id: number) {
        return await this.horarioClubService.delete(id);
    }
}
