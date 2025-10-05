import { IsString, IsOptional, IsEmail, IsEnum } from 'class-validator';
import { UserRole } from '../entity/usuario.entity';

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
