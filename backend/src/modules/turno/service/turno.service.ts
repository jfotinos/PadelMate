import { Injectable, BadRequestException, NotFoundException } from '@nestjs/common';
import { TurnoRepository } from '../repository/turno.repository';
import { CreateTurnoDto } from '../dto/turno.dto';
import { Turno, TipoTurno } from '../entity/turno.entity';
import { CanchaService } from 'src/modules/cancha/service/cancha.service';
import { ReservaService } from 'src/modules/reserva/service/reserva.service';
import { CreateReservaDto } from 'src/modules/reserva/dto/reserva.dto';
import { EstadoReserva, OrigenReserva } from 'src/modules/reserva/entities/reserva.entity';


@Injectable()
export class TurnoService {
    constructor(private readonly turnoRepository: TurnoRepository,
        private readonly canchaService: CanchaService,
        private readonly reservaService: ReservaService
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

    async createTurno(userId, dto: CreateTurnoDto): Promise<any> {
        const { idCancha, fecha, horaInicio } = dto;

        const cancha = await this.canchaService.getById(idCancha);
        if (!cancha) {
            throw new BadRequestException(`La cancha con ID ${idCancha} no existe`);
        }


        //Verificar si ya existe un turno con la misma combinación (cancha, fecha y horaInicio)
        const turnosExistentes = await this.turnoRepository.findByCanchaAndFecha(idCancha, fecha);
        const duplicado = turnosExistentes.find((t) => t.horaInicio === horaInicio);
        if (duplicado) {
            throw new BadRequestException(
                'Ya existe un turno en esa cancha con la misma fecha y hora de inicio',
            );
        }

        // Crear el nuevo turno con valores por defecto si no se envían
        const nuevoTurno = await this.turnoRepository.create({
            idCancha: dto.idCancha,
            fecha: dto.fecha,
            horaInicio: dto.horaInicio,
            horaFin: dto.horaFin,
            tipo: dto.tipo,
            slotsTotal: dto.slotsTotal,
            idUsuario: userId
        });

        const asd: CreateReservaDto = {
            idTurno: 1,          // ID del turno existente en la base
            idJugador: 1,        // ID del jugador existente
            slot: 1,             // slot si el turno es abierto
            estado: EstadoReserva.ACTIVA,    // EstadoReserva.ACTIVA
            origen: OrigenReserva.JUGADOR  // OrigenReserva.SISTEMA
        };

        const nuevaReserva = await this.reservaService.createReserva(asd);

        return nuevoTurno;
    }

    /**
     * Eliminar un turno por ID
     */
    async deleteById(id: number): Promise<void> {
        await this.turnoRepository.deleteById(id);
    }
}
