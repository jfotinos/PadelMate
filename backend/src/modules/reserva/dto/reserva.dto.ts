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
        };
    }
}
