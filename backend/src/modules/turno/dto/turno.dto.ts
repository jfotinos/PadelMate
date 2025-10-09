import { IsNotEmpty, IsOptional, IsEnum, IsNumber, IsString } from 'class-validator';
import { Turno, TipoTurno } from '../entity/turno.entity';

export class CreateTurnoDto {
    @IsNotEmpty()
    @IsNumber()
    idCancha: number;

    @IsNotEmpty()
    @IsString()
    fecha: string; // formato: YYYY-MM-DD

    @IsNotEmpty()
    @IsString()
    horaInicio: string; // formato: HH:mm:ss

    @IsNotEmpty()
    @IsString()
    horaFin: string; // formato: HH:mm:ss

    @IsOptional()
    @IsEnum(TipoTurno)
    tipo?: TipoTurno;

    @IsOptional()
    @IsNumber()
    slotsTotal?: number;
}

export class ResponseTurnoDto {
    id: number;
    idCancha: number;
    fecha: string;
    horaInicio: string;
    horaFin: string;
    tipo: TipoTurno;
    slotsTotal: number;

    static fromEntity(turno: Turno): ResponseTurnoDto {
        return {
            id: turno.id,
            idCancha: turno.idCancha,
            fecha: turno.fecha,
            horaInicio: turno.horaInicio,
            horaFin: turno.horaFin,
            tipo: turno.tipo,
            slotsTotal: turno.slotsTotal,
        };
    }
}
