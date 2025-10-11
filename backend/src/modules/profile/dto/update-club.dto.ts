import { IsOptional , IsString } from 'class-validator';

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
    @IsString()
    precioHora?: number;

    @IsOptional()
    @IsString()
    reglasBasicas?: string;
}