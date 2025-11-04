// src/modules/reserva/service/detalle-turno.service.ts
import { Injectable, BadRequestException, ForbiddenException, NotFoundException, forwardRef, Inject } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { DetalleTurnoRepository } from '../repository/detalle-turno.repository';
import { CreateDetalleTurnoDto, UpdateEstadoDetalleDto } from '../dto/reserva.dto';
import { DetalleTurno, EstadoDetalle } from '../entities/reserva.entity';
import { TurnoService } from 'src/modules/turno/service/turno.service';
import { Jugador } from 'src/modules/jugador/entities/jugador.entity';

@Injectable()
export class DetalleTurnoService {
    // constructor(
    //     private readonly detalleRepository: DetalleTurnoRepository,
    //     private readonly turnoService: TurnoService,
    //     @InjectRepository(Jugador)
    //     private readonly jugadorRepository: Repository<Jugador>
    // ) { }

    constructor(
        private readonly detalleRepository: DetalleTurnoRepository,
        @Inject(forwardRef(() => TurnoService))
        private readonly turnoService: TurnoService,
        @InjectRepository(Jugador)
        private readonly jugadorRepository: Repository<Jugador>,
    ) { }

    async getAll(): Promise<DetalleTurno[]> {
        return this.detalleRepository.findAll();
    }


    // Obtener detalle por ID con validación de acceso (solo owner o jugador)
    async getById(id: number, idUsuario: number): Promise<DetalleTurno> {
        const detalle = await this.detalleRepository.findOneById(id);
        const turno = await this.turnoService.getById(detalle.idTurno);
        const esDuenoDelTurno = turno.idUsuario === idUsuario;

        // Buscar el jugador del usuario autenticado
        const jugador = await this.jugadorRepository.findOne({
            where: { idUsuario }
        });

        const esJugadorDeLaSolicitud = jugador ? detalle.idJugador === jugador.id : false;

        if (!esDuenoDelTurno && !esJugadorDeLaSolicitud) {
            throw new ForbiddenException('No tienes permisos para ver este detalle de turno');
        }

        return detalle;
    }

    async getByTurnoId(idTurno: number): Promise<DetalleTurno[]> {
        return this.detalleRepository.findByTurnoId(idTurno);
    }

    async getByJugadorId(idJugador: number): Promise<DetalleTurno[]> {
        return this.detalleRepository.findByJugadorId(idJugador);
    }

    // Un jugador solicita unirse a un turno abierto
    async solicitarUnirse(dto: CreateDetalleTurnoDto): Promise<DetalleTurno> {
        const turno = await this.turnoService.getById(dto.idTurno);

        if (turno.tipo !== 'abierto') {
            throw new BadRequestException('Solo se puede solicitar unirse a turnos abiertos');
        }
        if (turno.idUsuario === dto.idJugador) {
            throw new BadRequestException('El dueño del turno no puede solicitar unirse a su propio turno');
        }
        return this.detalleRepository.create({
            ...dto,
            estado: EstadoDetalle.DISPONIBLE
        });
    }

    // El dueño del turno actualiza el estado de una solicitud
    async actualizarEstadoPorOwner(
        idDetalle: number,
        idUsuarioOwner: number,
        dto: UpdateEstadoDetalleDto
    ): Promise<DetalleTurno> {
        const detalle = await this.detalleRepository.findOneById(idDetalle);
        const turno = await this.turnoService.getById(detalle.idTurno);
        if (turno.idUsuario !== idUsuarioOwner) {
            throw new ForbiddenException('Solo el dueño del turno puede cambiar el estado de las solicitudes');
        }
        if (dto.estado === EstadoDetalle.SELECCIONADO) {
            const seleccionados = await this.detalleRepository.countSeleccionadosByTurno(detalle.idTurno);
            if (seleccionados >= turno.slotsTotal) {
                throw new BadRequestException('Ya se alcanzó el número máximo de jugadores para este turno');
            }
        }

        return this.detalleRepository.updateEstado(idDetalle, dto.estado);
    }

    // El jugador cancela su propia solicitud
    async cancelarPorJugador(idDetalle: number, idUsuario: number): Promise<DetalleTurno> {
        // Buscar el jugador del usuario autenticado
        const jugador = await this.jugadorRepository.findOne({
            where: { idUsuario }
        });

        if (!jugador) {
            throw new NotFoundException('No se encontró el perfil de jugador');
        }

        const detalle = await this.detalleRepository.findOneById(idDetalle);

        if (detalle.idJugador !== jugador.id) {
            throw new ForbiddenException('Solo puedes cancelar tus propias solicitudes');
        }
        if (detalle.estado === EstadoDetalle.CANCELADO) {
            throw new BadRequestException('La solicitud ya está cancelada');
        }
        return this.detalleRepository.updateEstado(idDetalle, EstadoDetalle.CANCELADO);
    }
    async deleteDetalle(id: number): Promise<void> {
        return this.detalleRepository.deleteById(id);
    }

    async createDetalleTurno(id_turno: number,
        id_jugador: number,
        fecha_solicitud: Date,
        estado: EstadoDetalle): Promise<DetalleTurno> {
        return this.detalleRepository.createDetalle({
            id_turno,
            id_jugador,
            fecha_solicitud,
            estado
        });
    }

    async getProximaReserva(idUsuario: number): Promise<any> {
        // Buscar el jugador del usuario autenticado
        const jugador = await this.jugadorRepository.findOne({
            where: { idUsuario }
        });

        if (!jugador) {
            return null;
        }

        // Buscar los detalles aceptados del jugador con relaciones
        const detalles = await this.detalleRepository.findByJugadorId(jugador.id);
        
        // Filtrar solo los aceptados y ordenar por fecha/hora más próxima
        const now = new Date();
        const proximoDetalle = detalles
            .filter(d => d.estado === EstadoDetalle.SELECCIONADO && d.turno)
            .filter(d => {
                const fechaTurno = new Date(`${d.turno.fecha}T${d.turno.horaInicio}`);
                return fechaTurno > now;
            })
            .sort((a, b) => {
                const fechaA = new Date(`${a.turno.fecha}T${a.turno.horaInicio}`);
                const fechaB = new Date(`${b.turno.fecha}T${b.turno.horaInicio}`);
                return fechaA.getTime() - fechaB.getTime();
            })[0];

        if (!proximoDetalle || !proximoDetalle.turno || !proximoDetalle.turno.cancha) {
            return null;
        }

        const turno = proximoDetalle.turno;
        const cancha = turno.cancha;
        const club = cancha.club;

        return {
            club: club ? club.nombreClub : 'Club desconocido',
            cancha: cancha.nombre,
            fecha: turno.fecha,
            hora: `${turno.horaInicio.substring(0, 5)} - ${turno.horaFin.substring(0, 5)}`
        };
    }
}
