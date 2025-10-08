// src/modules/cancha/dto/cancha.dto.ts
import { IsNotEmpty, IsOptional, IsString, IsNumber } from 'class-validator';
import { Cancha } from '../entity/cancha.entity';

export class CreateCanchaDto {
    @IsNotEmpty()
    @IsNumber()
    idClub: number;

    @IsNotEmpty()
    @IsString()
    nombre: string;

    @IsOptional()
    @IsString()
    tipo?: string; // Ej: Padel, Tenis, Futbol
}

export class UpdateCanchaDto {
    @IsOptional()
    @IsString()
    nombre?: string;

    @IsOptional()
    @IsString()
    tipo?: string;
}

export class ResponseCanchaDto {
    id: number;
    idClub: number;
    nombre: string;
    tipo?: string;

    static fromEntity(cancha: Cancha): ResponseCanchaDto {
        return {
            id: cancha.id,
            idClub: cancha.idClub,
            nombre: cancha.nombre,
            tipo: cancha.tipo,
        };
    }
}
