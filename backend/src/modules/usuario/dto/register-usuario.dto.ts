import { UserRole } from '../entities/usuario.entity';

export class RegisterUsuarioDto {
    email: string;
    password: string;
    rol: UserRole;
}