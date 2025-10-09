// src/modules/reserva/dto/reserva.dto.ts
import { IsNotEmpty, IsNumber, IsOptional, IsEnum } from 'class-validator';
import { EstadoReserva, OrigenReserva } from '../entities/reserva.entity';

export class CreateReservaDto {
    @IsNotEmpty()
    @IsNumber()
    idTurno: number;

    @IsOptional()
    @IsNumber()
    idJugador?: number;

    @IsOptional()
    @IsNumber()
    slot?: number;

    @IsOptional()
    @IsEnum(EstadoReserva)
    estado?: EstadoReserva;

    @IsNotEmpty()
    @IsEnum(OrigenReserva)
    origen: OrigenReserva;
}

export class ResponseReservaDto {
    id: number;
    idTurno: number;
    idJugador?: number;
    slot?: number;
    fechaReserva: Date;
    estado: EstadoReserva;
    origen: OrigenReserva;

    static fromEntity(reserva: any): ResponseReservaDto {
        return {
            id: reserva.id,
            idTurno: reserva.idTurno,
            idJugador: reserva.idJugador,
            slot: reserva.slot,
            fechaReserva: reserva.fechaReserva,
            estado: reserva.estado,
            origen: reserva.origen,
        };
    }
}
