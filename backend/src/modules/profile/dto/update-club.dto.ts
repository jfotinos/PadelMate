import { IsDecimal, IsOptional , IsString } from 'class-validator';

export class UpdateClubDto {
    @IsOptional()
    @IsString()
    nombre?: string;

    @IsOptional()
    @IsString()
    direccion?: string;

    @IsOptional()
    @IsString()
    telefono?: string;

    @IsOptional()
    @IsDecimal()
    precioBase?: number;

    @IsOptional()
    @IsString()
    reglasBasicas?: string;

    @IsOptional()
    @IsString()
    imagen?: string;
}