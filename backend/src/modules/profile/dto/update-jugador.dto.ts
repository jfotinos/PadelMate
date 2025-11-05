import { IsOptional, IsString, IsDecimal } from 'class-validator';

export class UpdateJugadorDto {
    @IsOptional()
    @IsString()
    nombre?: string;

    @IsOptional()
    @IsString()
    categoria?: string;

    @IsOptional()
    @IsString()
    posicion?: string;

    @IsOptional()
    @IsString()
    fotoPerfil?: string;

    @IsOptional()
    @IsString()
    telefono?: string;

    @IsOptional()
    @IsDecimal()
    puntuacion?: number;
}