import {
    Controller,
    Get,
    Post,
    Put,
    Delete,
    Param,
    Body,
    ParseIntPipe,
    UseGuards,
    HttpException,
    Request,
    HttpStatus
} from '@nestjs/common';
import { HorarioClubService } from '../service/horario-club.service';
import { HorarioClubInterface } from '../interface/horario-club-repository.interface';
import { AuthGuard } from '@nestjs/passport';
import { UpdateHorarioClubDto } from '../dto/horario-club.dto';
@UseGuards(AuthGuard('jwt'))
@Controller('horario-club')
export class HorarioClubController {
    constructor(
        private readonly horarioClubService: HorarioClubService
    ) { }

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


    @Post('update')
    async updateHorarios(@Request() req, @Body() dto: UpdateHorarioClubDto) {
        try {
            const userId = req.user?.id || 1; // fallback a 1 para pruebas
            return await this.horarioClubService.UpdateHorarios(userId, dto);
        } catch (error) {
            throw new HttpException(
                { message: 'Error al actualizar horarios', details: error.message },
                HttpStatus.INTERNAL_SERVER_ERROR,
            );
        }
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
