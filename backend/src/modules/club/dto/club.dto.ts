import { IsNotEmpty, IsOptional, IsString, IsNumber } from 'class-validator';
import { Club } from '../entity/club.entity';

export class CreateClubDto {
    @IsNotEmpty()
    @IsString()
    nombreClub: string;

    @IsOptional()
    @IsString()
    direccion?: string;

    @IsOptional()
    @IsString()
    telefonoContacto?: string;

    @IsOptional()
    @IsNumber()
    precioHora?: number;

    @IsOptional()
    @IsString()
    reglasBasicas?: string;
}

export class ResponseClubDto {
    id: number;
    nombreClub: string;
    direccion?: string;
    telefonoContacto?: string;
    precioHora?: number;
    reglasBasicas?: string;
    imagen?: string;
    ciudad?: string;

    static fromEntity(club: Club): ResponseClubDto {
        return {
            id: club.id,
            nombreClub: club.nombreClub,
            direccion: club.direccion,
            telefonoContacto: club.telefonoContacto,
            reglasBasicas: club.reglasBasicas,
            imagen: club.imagen,
            ciudad: club.ciudad,

        };
    }
}
