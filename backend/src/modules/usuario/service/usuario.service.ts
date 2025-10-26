import { BadRequestException, Inject, Injectable, InternalServerErrorException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { IUsuarioRepository } from '../interface/usuario-repository.interface';
import { Usuario, UserRole } from '../entity/usuario.entity';
import * as bcrypt from 'bcrypt';
import { ConfigService } from '@nestjs/config';
import { RegisterUsuarioDto, ResponseUsuarioDto } from '../dto/usuario.dto';
import { plainToInstance } from 'class-transformer';
import { Jugador } from '../../jugador/entities/jugador.entity';
import { Club } from '../../club/entity/club.entity';

@Injectable()
export class UsuarioService {
    constructor(
        @Inject('IUsuarioRepository')
        private readonly usuarioRepository: IUsuarioRepository,
        private readonly configService: ConfigService,
        @InjectRepository(Jugador)
        private readonly jugadorRepo: Repository<Jugador>,
        @InjectRepository(Club)
        private readonly clubRepo: Repository<Club>,
    ) { }

    async getUser(userId: number): Promise<ResponseUsuarioDto> {
        const usuario = await this.usuarioRepository.findOneById(userId);

        if (!usuario) {
            throw new BadRequestException('Usuario no encontrado');
        }

        return plainToInstance(ResponseUsuarioDto, usuario, {
            excludeExtraneousValues: true,
        });
    }

    async findByUsuario(usuario: string): Promise<Usuario | null> {
        return this.usuarioRepository.findOne(usuario);
    }

    async updateRefreshToken(userId: number, refreshToken: string): Promise<void> {
        await this.usuarioRepository.updateRefreshToken(userId, refreshToken);
    }

    async findById(id: number): Promise<Usuario | undefined> {
        return this.usuarioRepository.findOneById(id);
    }

    async removeRefreshToken(userId: number): Promise<void> {
        await this.usuarioRepository.removeRefreshToken(userId);
    }

    async findByRefreshToken(refreshToken: string): Promise<Usuario | null> {
        return this.usuarioRepository.findByRefreshToken(refreshToken);
    }

    async findByEmail(email: string): Promise<Usuario | null> {
        return this.usuarioRepository.findByEmail(email);
    }

    async register(dto: RegisterUsuarioDto): Promise<Usuario> {
        // Validación previa: si el email ya existe, lanza excepción directamente
        const exists = await this.usuarioRepository.findByEmail(dto.email);
        if (exists) {
            throw new BadRequestException('El email ya está registrado');
        }

        try {
            // Hashea la contraseña
            const hashedPassword = await bcrypt.hash(dto.password, 10); // salt rounds

            // Crea el usuario
            const usuario = await this.usuarioRepository.create({
                email: dto.email,
                password: hashedPassword,
                rol: dto.rol,
                nombre: dto.nombre || '',
                usuario: dto.usuario || '', // si es opcional
            });

            // Guarda en DB
            const newUsuario = await this.usuarioRepository.save(usuario);

            if (dto.rol === UserRole.CLUB) {
                await this.createClubForUser(newUsuario);
            }
            if (dto.rol === UserRole.JUGADOR) {
                await this.createJugadorForUser(newUsuario);
            }
            return newUsuario;

        } catch (error: any) {
            // Manejo de errores inesperados
            throw new InternalServerErrorException('Error inesperado al registrar el usuario');
        }
    }

    private async createJugadorForUser(usuario: Usuario): Promise<Jugador> {
        const jugador = new Jugador();
        jugador.idUsuario = usuario.id;
        jugador.nombre = usuario.nombre || 'Jugador';
        jugador.categoria = undefined;
        jugador.posicion = undefined;
        jugador.fotoPerfil = undefined;
        jugador.telefono = undefined;
        return await this.jugadorRepo.save(jugador);
    }

    private async createClubForUser(usuario: Usuario): Promise<Club> {
        const club = new Club();
        club.idUsuario = usuario.id;
        club.nombreClub = usuario.nombre || 'Club';
        club.direccion = undefined;
        club.telefonoContacto = undefined;
        club.reglasBasicas = undefined;
        return await this.clubRepo.save(club);
    }
}
