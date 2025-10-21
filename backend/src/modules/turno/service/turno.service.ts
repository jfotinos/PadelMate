import { Injectable, BadRequestException, NotFoundException } from '@nestjs/common';
import { TurnoRepository } from '../repository/turno.repository';
import { CreateTurnoDto, ResponseGetTurnosDto, ResponseTurnoDto } from '../dto/turno.dto';
import { Turno, TipoTurno } from '../entity/turno.entity';
import { CanchaService } from 'src/modules/cancha/service/cancha.service';

@Injectable()
export class TurnoService {
    constructor(
        private readonly turnoRepository: TurnoRepository,
        private readonly canchaService: CanchaService
    ) { }

    /**
     * Obtener todos los turnos
     */
    async getAll(): Promise<Turno[]> {
        return this.turnoRepository.findAll();
    }

    /**
     * Obtener un turno por ID
     */
    async getById(id: number): Promise<Turno> {
        const turno = await this.turnoRepository.findOneById(id);
        if (!turno) {
            throw new NotFoundException('Turno no encontrado');
        }
        return turno;
    }

    /**
     * Obtener turnos por cancha y fecha
     */
    async getByCanchaAndFecha(idCancha: number, fecha: string): Promise<Turno[]> {
        if (!idCancha || !fecha) {
            throw new BadRequestException('Se requieren idCancha y fecha válidos');
        }

        const turnos = await this.turnoRepository.findByCanchaAndFecha(idCancha, fecha);
        return turnos;
    }

    /**
     * Obtener turnos por tipo (abierto / cerrado)
     */
    async getByTipo(tipo: TipoTurno): Promise<Turno[]> {
        if (!Object.values(TipoTurno).includes(tipo)) {
            throw new BadRequestException(`Tipo de turno inválido: ${tipo}`);
        }
        return this.turnoRepository.findByTipo(tipo);
    }

    /**
     * Crear un nuevo turno
     */
    async createTurnos(idUsuario: number, dto: CreateTurnoDto): Promise<Turno[]> {
        const turnosCreados: Turno[] = [];

        for (const turnoDto of dto.turnos) {
            const { idCancha, fecha, horaInicio, horaFin, tipo, slotsTotal } = turnoDto;

            // Verificar si la cancha existe
            const cancha = await this.canchaService.getById(idCancha);
            if (!cancha) {
                throw new BadRequestException(`La cancha con ID ${idCancha} no existe`);
            }

            // Verificar duplicados
            const turnosExistentes = await this.turnoRepository.findByCanchaAndFecha(idCancha, fecha);
            const duplicado = turnosExistentes.find((t) => t.horaInicio === horaInicio);
            if (duplicado) {
                throw new BadRequestException(
                    `Ya existe un turno en la cancha ${idCancha} con fecha ${fecha} y hora ${horaInicio}`,
                );
            }

            // Insertar el turno
            const nuevoTurno = await this.turnoRepository.create({
                idCancha,
                fecha,
                horaInicio,
                horaFin,
                tipo: tipo || TipoTurno.CERRADO,
                slotsTotal: slotsTotal || 4,
                idUsuario,
            });

            turnosCreados.push(nuevoTurno);
        }

        return turnosCreados;
    }

    /**
     * Eliminar un turno por ID
     */
    async deleteById(id: number): Promise<void> {
        await this.turnoRepository.deleteById(id);
    }

    getTurnos(idClub: number, fecha: string): Promise<ResponseGetTurnosDto[]> {
        return this.turnoRepository.getTurnos(idClub, fecha);
    }
}
