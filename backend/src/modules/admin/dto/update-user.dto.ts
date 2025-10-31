import { IsEmail, IsIn, IsOptional, IsBoolean } from 'class-validator';
import { UserRole } from 'src/modules/usuario/entity/usuario.entity';

export class UpdateUserDto {
  @IsOptional() @IsEmail()
  email?: string;

  @IsOptional() @IsIn([UserRole.JUGADOR, UserRole.CLUB, UserRole.ADMIN])
  rol?: UserRole;

  @IsOptional() @IsBoolean()
  baneado?: boolean;
}
