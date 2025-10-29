import { IsNotEmpty, IsOptional, IsString, IsNumber, IsDecimal } from 'class-validator';
import { PartialType } from '@nestjs/mapped-types';
import { Jugador } from '../entities/jugador.entity';
import { Usuario } from 'src/modules/usuario/entity/usuario.entity';

export class ResponseJugadorDto {
  id: number;
  nombre: string;
  categoria?: string;
  posicion?: string;
  fotoPerfil?: string;
  telefono?: string;
  puntuacion?: number;
  idUsuario: number;
  usuario?: Partial<Usuario>;

  static fromEntity(jugador: Jugador): ResponseJugadorDto {
    return {
      id: jugador.id,
      nombre: jugador.nombre,
      categoria: jugador.categoria,
      posicion: jugador.posicion,
      fotoPerfil: jugador.fotoPerfil,
      telefono: jugador.telefono,
      puntuacion: jugador.puntuacion,
      idUsuario: jugador.idUsuario,
      usuario: jugador.usuario
        ? {
            id: jugador.usuario.id,
            email: jugador.usuario.email,
            rol: jugador.usuario.rol,
          }
        : undefined,
    };
  }
}

export class CreateJugadorDto {
  @IsNotEmpty()
  @IsString()
  nombre: string;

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

  @IsNotEmpty()
  @IsNumber()
  idUsuario: number;
}

// export class UpdateJugadorDto extends PartialType(CreateJugadorDto) {}
