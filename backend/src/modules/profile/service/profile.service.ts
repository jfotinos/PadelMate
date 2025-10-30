import { Injectable, NotFoundException } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { Usuario, UserRole } from "../../usuario/entity/usuario.entity";
import { Jugador } from "../../jugador/entities/jugador.entity";
import { Club } from "../../club/entity/club.entity";
import { ProfileResponseDto } from "../dto/profile-response.dto";
import { UpdateProfileDto } from "../dto/update-profile.dto";

@Injectable()
export class ProfileService {
    constructor(
        @InjectRepository(Usuario) private readonly usuarioRepo: Repository<Usuario>,
        @InjectRepository(Jugador) private readonly jugadorRepo: Repository<Jugador>,
        @InjectRepository(Club) private readonly clubRepo: Repository<Club>,
    ) { }

    async getMe(userId: number): Promise<ProfileResponseDto> {
        const usuario = await this.usuarioRepo.findOne({
            where: { id: userId },
            relations: ["jugador", "club"],
        });
        if (!usuario) throw new NotFoundException("Usuario no encontrado");

        if (usuario.rol === UserRole.JUGADOR) {
            let jug = await this.jugadorRepo.findOne({ where: { idUsuario: userId } });

            // Creamos el jugador si no existe
            if (!jug) {
                jug = new Jugador();
                jug.idUsuario = userId;
                jug.nombre = usuario.nombre || 'Usuario';
                jug.categoria = undefined;
                jug.posicion = undefined;
                jug.fotoPerfil = undefined;
                jug.telefono = undefined;
                jug = await this.jugadorRepo.save(jug);
            }
            
            return {
                rol: UserRole.JUGADOR,
                email: usuario.email,
                idUsuario: userId,
                idJugador: jug.id,
                nombreJugador: jug.nombre,
                categoria: jug.categoria ?? null,
                posicion: jug.posicion ?? null,
                fotoPerfil: jug.fotoPerfil ?? null,
                telefono: jug.telefono ?? null,
                puntuacion: jug.puntuacion ?? null,
            };
        }

        if (usuario.rol === UserRole.CLUB) {
            let club = await this.clubRepo.findOne({ where: { idUsuario: userId } });
            
            // Creamos club si no existe
            if (!club) {
                club = new Club();
                club.idUsuario = userId;
                club.nombreClub = usuario.nombre || 'Club';
                club.direccion = undefined;
                club.telefonoContacto = undefined;
                club.reglasBasicas = undefined;
                club = await this.clubRepo.save(club);
            }
            
            return {
                rol: UserRole.CLUB,
                email: usuario.email,
                idUsuario: userId,
                idClub: club.id,
                nombreClub: club.nombreClub,
                direccion: club.direccion,
                telefono: club.telefonoContacto,
                reglasBasicas: club.reglasBasicas ?? null,
                precioBase: club.precioBase ?? null,
                imagenClub: club.imagen ?? null,
            };
        }

        return { rol: UserRole.ADMIN, email: usuario.email, idUsuario: userId };
    }

    async updateMe(userId: number, dto: UpdateProfileDto): Promise<ProfileResponseDto> {
        const usuario = await this.usuarioRepo.findOne({ where: { id: userId } });
        if (!usuario) throw new NotFoundException("Usuario no encontrado");

        if (usuario.rol === UserRole.JUGADOR) {
            const jug = await this.jugadorRepo.findOne({ where: { idUsuario: userId } });
            if (!jug) throw new NotFoundException("Jugador no encontrado");

            if (dto.nombre !== undefined) jug.nombre = dto.nombre;
            if (dto.categoria !== undefined) jug.categoria = dto.categoria;
            if (dto.posicion !== undefined) jug.posicion = dto.posicion;
            if (dto.fotoPerfil !== undefined) jug.fotoPerfil = dto.fotoPerfil;
            if (dto.telefono !== undefined) jug.telefono = dto.telefono;
            if (dto.puntuacion !== undefined) jug.puntuacion = dto.puntuacion;

            await this.jugadorRepo.save(jug);
            return this.getMe(userId);
        }

        if (usuario.rol === UserRole.CLUB) {
            const club = await this.clubRepo.findOne({ where: { idUsuario: userId } });
            if (!club) throw new NotFoundException("Club no encontrado");

            if (dto.nombre !== undefined) club.nombreClub = dto.nombre;
            if (dto.direccion !== undefined) club.direccion = dto.direccion;
            if (dto.telefono !== undefined) club.telefonoContacto = dto.telefono;
            if (dto.reglasBasicas !== undefined) club.reglasBasicas = dto.reglasBasicas;
            if (dto.precioBase !== undefined) club.precioBase = dto.precioBase;
            if (dto.imagen !== undefined) club.imagen = dto.imagen;

            await this.clubRepo.save(club);
            return this.getMe(userId);
        }

        return { rol: UserRole.ADMIN, email: usuario.email };
    }
}