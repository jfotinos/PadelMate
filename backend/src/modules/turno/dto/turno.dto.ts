import { IsNotEmpty, IsOptional, IsEnum, IsNumber, IsString, IsInt, IsArray, ValidateNested, IsDateString, Min } from 'class-validator';
import { Turno, TipoTurno } from '../entity/turno.entity';
import { Type } from 'class-transformer';

export class TurnoItemDto {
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

export class CreateTurnoDto {
    @IsArray()
    @ValidateNested({ each: true })
    @Type(() => TurnoItemDto)
    turnos: TurnoItemDto[];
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

export class ResponseTurnoDetalladoDto {
    id: number;
    idCancha: number;
    fecha: string;
    horaInicio: string;
    horaFin: string;
    tipo: TipoTurno;
    slotsTotal: number;
    idUsuario: number;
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
    detalles?: {
        id: number;
        idJugador: number;
        estado: string;
        fechaSolicitud: Date;
        jugador?: {
            id: number;
            nombre: string;
            categoria?: string;
        };
    }[];

    static fromEntity(turno: Turno): ResponseTurnoDetalladoDto {
        return {
            id: turno.id,
            idCancha: turno.idCancha,
            fecha: turno.fecha,
            horaInicio: turno.horaInicio,
            horaFin: turno.horaFin,
            tipo: turno.tipo,
            slotsTotal: turno.slotsTotal,
            idUsuario: turno.idUsuario,
            cancha: turno.cancha ? {
                id: turno.cancha.id,
                nombre: turno.cancha.nombre,
                tipo: turno.cancha.tipo,
                club: turno.cancha.club ? {
                    id: turno.cancha.club.id,
                    nombreClub: turno.cancha.club.nombreClub,
                    direccion: turno.cancha.club.direccion,
                    imagen: turno.cancha.club.imagen,
                } : undefined,
            } : undefined,
            detalles: turno.detalles ? turno.detalles.map(d => ({
                id: d.id,
                idJugador: d.idJugador,
                estado: d.estado,
                fechaSolicitud: d.fechaSolicitud,
                jugador: d.jugador ? {
                    id: d.jugador.id,
                    nombre: d.jugador.nombre,
                    categoria: d.jugador.categoria,
                } : undefined,
            })) : undefined,
        };
    }
}


export class GetTurnosDto {
    @IsInt({ message: 'El idClub debe ser un número entero' })
    @IsNotEmpty({ message: 'El idClub es obligatorio' })
    idClub: number;

    @IsString({ message: 'La fecha debe ser una cadena de texto' })
    @IsNotEmpty({ message: 'La fecha es obligatoria' })
    fecha: string; // formato esperado: 'YYYY-MM-DD'
}

export class ResponseGetTurnosDto {
    id_club: number;
    id_cancha: number;
    fecha: string;       // YYYY-MM-DD
    hora_inicio: string; // HH:mm:ss
    hora_fin: string;    // HH:mm:ss
    estado: 'Disponible' | 'Reservado';
}

//para el filtrado y paginacion
export class QueryTurnoDto {
    @IsNumber()
    @IsNotEmpty()
    @Type(() => Number)
    idClub: number;

    @IsOptional()
    @IsDateString()
    fecha?: string;

    @IsOptional()
    @IsNumber()
    @Type(() => Number)
    idCancha?: number;

    @IsOptional()
    @IsNumber()
    @Type(() => Number)
    @Min(1)
    page?: number;

    @IsOptional()
    @IsNumber()
    @Type(() => Number)
    @Min(1)
    limit?: number;
}