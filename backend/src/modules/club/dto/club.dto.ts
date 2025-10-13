import { IsOptional, IsString, IsNumber, IsNotEmpty } from 'class-validator';
import { Club } from '../entity/club.entity';
import { Ciudad } from 'src/modules/ciudad/entity/ciudad.entity';

export class ResponseClubDto {
    id: number;
    nombreClub: string;
    direccion?: string;
    telefonoContacto?: string;
    reglasBasicas?: string;
    imagen?: string;
    ciudad: Ciudad;


    static fromEntity(club: Club): ResponseClubDto {
        return {
            id: club.id,
            nombreClub: club.nombreClub,
            direccion: club.direccion,
            telefonoContacto: club.telefonoContacto,
            reglasBasicas: club.reglasBasicas,
            imagen: club.imagen,
            ciudad: club.ciudad

        };
    }
}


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
    @IsString()
    reglasBasicas?: string;

    @IsOptional()
    @IsString()
    imagen?: string;

    // Relación con Ciudad
    @IsOptional()
    @IsNumber()
    idCiudad?: number;
}
