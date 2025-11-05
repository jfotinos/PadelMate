import { IsString, IsNotEmpty, IsEmail } from 'class-validator';

export class LoginDto {
    @IsString()
    @IsNotEmpty({ message: 'El email es obligatorio' })
    // @IsEmail({}, { message: 'Debe ser un email válido' })
    email: string;

    @IsString()
    @IsNotEmpty({ message: 'La contraseña es obligatoria' })
    password: string;
}
