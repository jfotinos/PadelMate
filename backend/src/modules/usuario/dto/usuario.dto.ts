import { IsString, IsOptional, IsEmail, IsEnum } from 'class-validator';
import { UserRole } from '../entity/usuario.entity';
import { Expose } from 'class-transformer';

export class RegisterUsuarioDto {
    @IsOptional()
    @IsString()
    nombre?: string;

    @IsOptional()
    @IsString()
    usuario?: string;

    @IsString()
    password: string;

    @IsEnum(UserRole)
    rol: UserRole;

    @IsEmail()
    email: string;
}


export class ResponseUsuarioDto {
    @Expose()
    id: number;

    @Expose()
    nombre?: string;

    @Expose()
    usuario?: string;

    @Expose()
    email: string;

    @Expose()
    rol: UserRole;
}
