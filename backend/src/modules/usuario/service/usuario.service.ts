import { BadRequestException, Inject, Injectable, InternalServerErrorException } from '@nestjs/common';
import { IUsuarioRepository } from '../interface/usuario-repository.interface';
import { Usuario } from '../entity/usuario.entity';
import * as bcrypt from 'bcrypt';
import { ConfigService } from '@nestjs/config';
import { RegisterUsuarioDto, ResponseUsuarioDto } from '../dto/usuario.dto';
import { plainToInstance } from 'class-transformer';

@Injectable()
export class UsuarioService {
    constructor(
        @Inject('IUsuarioRepository')
        private readonly usuarioRepository: IUsuarioRepository,
        private readonly configService: ConfigService,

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
            return await this.usuarioRepository.save(usuario);

        } catch (error: any) {
            // Manejo de errores inesperados
            throw new InternalServerErrorException('Error inesperado al registrar el usuario');
        }
    }
}
