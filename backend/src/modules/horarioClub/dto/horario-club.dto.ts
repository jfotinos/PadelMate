import { IsEnum, IsInt, IsOptional, IsString } from 'class-validator';

export class CreateHorarioClubDto {
    @IsInt()
    idClub: number;

    @IsEnum(['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo'])
    diaSemana: string;

    @IsString()
    horaInicio: string;

    @IsString()
    horaFin: string;

    @IsInt()
    duracionTurno: number;

}
