import { IsNotEmpty, IsOptional, IsString, IsBoolean } from 'class-validator';
import { PartialType } from '@nestjs/mapped-types';

export class CreateCiudadDto {
    @IsString()
    @IsNotEmpty({ message: 'El nombre de la ciudad es obligatorio' })
    nombre: string;

    @IsString()
    @IsOptional()
    provincia?: string;

    @IsBoolean()
    @IsOptional()
    activo?: boolean;
}

export class UpdateCiudadDto extends PartialType(CreateCiudadDto) { }
