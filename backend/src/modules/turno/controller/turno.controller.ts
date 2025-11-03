import {
    Controller,
    Get,
    Post,
    Delete,
    Param,
    Body,
    Query,
    ParseIntPipe,
    UseGuards,
    InternalServerErrorException,
    Request,
    ValidationPipe
} from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { TurnoService } from '../service/turno.service';
import { CreateTurnoDto, GetTurnosDto, ResponseGetTurnosDto, ResponseTurnoDto, ResponseTurnoDetalladoDto, QueryTurnoDto } from '../dto/turno.dto';
import { TipoTurno } from '../entity/turno.entity';
import { Turno } from '../entity/turno.entity';

@Controller('turnos')
export class TurnoController {
    constructor(private readonly turnoService: TurnoService) { }

    /**
     * Obtener todos los turnos
     */
    @Get('all')
    async getAllTurnos(): Promise<ResponseTurnoDto[]> {
        const turnos = await this.turnoService.getAll();
        return turnos.map((t) => ResponseTurnoDto.fromEntity(t));
    }

    /**
     * Obtener un turno por ID
     */
    @Get(':id')
    async getTurnoById(@Param('id', ParseIntPipe) id: number): Promise<ResponseTurnoDto> {
        const turno = await this.turnoService.getById(id);
        return ResponseTurnoDto.fromEntity(turno);
    }

    /**
     * Obtener turnos por cancha y fecha
     * Ejemplo: GET /api/turnos?cancha=1&fecha=2025-10-10
     */
    @Get()
    async getTurnosByCanchaYFecha(
        @Query('cancha', ParseIntPipe) idCancha: number,
        @Query('fecha') fecha: string,
    ): Promise<ResponseTurnoDto[]> {
        try {
            const turnos = await this.turnoService.getByCanchaAndFecha(idCancha, fecha);
            return turnos.map((t) => ResponseTurnoDto.fromEntity(t));
        } catch (error) {
            throw new InternalServerErrorException('Error al obtener los turnos por cancha y fecha');
        }
    }

    /**
     * Obtener turnos por tipo (abierto / cerrado)
     * Ejemplo: GET /api/turnos/tipo/abierto
     * Si el tipo es 'abierto', excluye los turnos creados por el usuario autenticado
     */
    @Get('tipo/:tipo')
    @UseGuards(AuthGuard('jwt'))
    async getTurnosByTipo(
        @Param('tipo') tipo: TipoTurno,
        @Request() req
    ): Promise<ResponseTurnoDetalladoDto[]> {
        const userId = req.user?.id;
        const turnos = await this.turnoService.getByTipo(tipo, userId);
        return turnos.map((t) => ResponseTurnoDetalladoDto.fromEntity(t));
    }

    /**
     * Crear un nuevo turno (solo usuarios autenticados)
     */
    @Post('create')
    @UseGuards(AuthGuard('jwt'))
    async createTurno(
        @Request() req,
        @Body() dto: CreateTurnoDto
    ): Promise<any> {
        const userId = req.user.id;
        return this.turnoService.createTurnos(userId, dto);
    }

    /**
     * Eliminar un turno por ID
     */
    @Delete(':id')
    @UseGuards(AuthGuard('jwt'))
    async deleteTurno(@Param('id', ParseIntPipe) id: number): Promise<{ message: string }> {
        await this.turnoService.deleteById(id);
        return { message: `Turno con ID ${id} eliminado correctamente` };
    }

    /**
     * * Obtener turnos disponibles/reservados para un club en una fecha específica 
     */
    @UseGuards(AuthGuard('jwt'))
    @Post('getTurnos')
    async getTurnos(@Body() body: GetTurnosDto): Promise<ResponseGetTurnosDto[]> {
        const { idClub, fecha } = body;
        return await this.turnoService.getTurnos(idClub, fecha);
    }

    @UseGuards(AuthGuard('jwt'))
    @Post('getTurnosClub')
    async getTurnosClub(@Body('idClub', ParseIntPipe) idClub: number): Promise<any> {
        const turnos = await this.turnoService.getTurnosByClub(idClub);
        return turnos;
    }

    @UseGuards(AuthGuard('jwt'))
    @Post('getTurnosFiltrados')
    async searchTurnos(
      @Body(new ValidationPipe()) dto: QueryTurnoDto
    ): Promise<any> {
        return await this.turnoService.getTurnosDetConFiltros(dto.idClub, dto);
    }
}
