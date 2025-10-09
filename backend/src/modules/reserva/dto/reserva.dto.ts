// src/modules/reserva/dto/reserva.dto.ts
import { IsNotEmpty, IsNumber, IsOptional, IsEnum } from 'class-validator';
import { EstadoReserva } from '../entities/reserva.entity';

export class CreateReservaDto {
    @IsNotEmpty()
    @IsNumber()
    idTurno: number;

    @IsOptional()
    @IsNumber()
    idUsuario: number;

    @IsOptional()
    @IsNumber()
    slot?: number;

    @IsOptional()
    @IsEnum(EstadoReserva)
    estado?: EstadoReserva;

}

export class ResponseReservaDto {
    id: number;
    idTurno: number;
    idUsuario: number;
    slot?: number;
    fechaReserva: Date;
    estado: EstadoReserva;

    static fromEntity(reserva: any): ResponseReservaDto {
        return {
            id: reserva.id,
            idTurno: reserva.idTurno,
            idUsuario: reserva.idUsuario,
            slot: reserva.slot,
            fechaReserva: reserva.fechaReserva,
            estado: reserva.estado,
        };
    }
}
