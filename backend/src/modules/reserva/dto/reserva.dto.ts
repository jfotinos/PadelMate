// src/modules/reserva/dto/reserva.dto.ts
import { IsNotEmpty, IsNumber, IsOptional, IsEnum } from 'class-validator';
import { EstadoDetalle } from '../entities/reserva.entity';

export class CreateDetalleTurnoDto {
    @IsNotEmpty()
    @IsNumber()
    idTurno: number;

    @IsNotEmpty()
    @IsNumber()
    idJugador: number;

    @IsOptional()
    @IsEnum(EstadoDetalle)
    estado?: EstadoDetalle;
}

export class UpdateEstadoDetalleDto {
    @IsNotEmpty()
    @IsEnum(EstadoDetalle)
    estado: EstadoDetalle;
}

export class ResponseDetalleTurnoDto {
    id: number;
    idTurno: number;
    idJugador: number;
    fechaSolicitud: Date;
    estado: EstadoDetalle;
    jugador?: {
        id: number;
        nombre: string;
        categoria?: string;
    };
    turno?: {
        id: number;
        fecha: string;
        horaInicio: string;
        horaFin: string;
        tipo: 'abierto' | 'cerrado';
        slotsTotal: number;
        owner?: {
            id: number;
            nombre: string;
        };
        cancha?: {
            id: number;
            nombre: string;
            tipo?: string;
            club?: {
                id: number;
                nombreClub: string;
                direccion?: string;
                imagen?: string;
            };
        };
    };

    static fromEntity(detalle: any): ResponseDetalleTurnoDto {
        return {
            id: detalle.id,
            idTurno: detalle.idTurno,
            idJugador: detalle.idJugador,
            fechaSolicitud: detalle.fechaSolicitud,
            estado: detalle.estado,
            jugador: detalle.jugador ? {
                id: detalle.jugador.id,
                nombre: detalle.jugador.nombre,
                categoria: detalle.jugador.categoria,
            } : undefined,
            turno: detalle.turno ? {
                id: detalle.turno.id,
                fecha: detalle.turno.fecha,
                horaInicio: detalle.turno.horaInicio,
                horaFin: detalle.turno.horaFin,
                tipo: detalle.turno.tipo,
                slotsTotal: detalle.turno.slotsTotal,
                owner: detalle.turno.jugador ? {
                    id: detalle.turno.jugador.id,
                    nombre: detalle.turno.jugador.nombre,
                } : detalle.turno.club ? {
                    id: detalle.turno.club.id,
                    nombre: detalle.turno.club.nombreClub,
                } : undefined,
                cancha: detalle.turno.cancha ? {
                    id: detalle.turno.cancha.id,
                    nombre: detalle.turno.cancha.nombre,
                    tipo: detalle.turno.cancha.tipo,
                    club: detalle.turno.cancha.club ? {
                        id: detalle.turno.cancha.club.id,
                        nombreClub: detalle.turno.cancha.club.nombreClub,
                        direccion: detalle.turno.cancha.club.direccion,
                        imagen: detalle.turno.cancha.club.imagen,
                    } : undefined,
                } : undefined,
            } : undefined,
        };
    }
}
