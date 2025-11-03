// src/modules/cancha/service/cancha.service.ts
import { Injectable, BadRequestException } from '@nestjs/common';
import { CanchaRepository } from '../repository/cancha.repository';
import { Cancha } from '../entity/cancha.entity';
import { UsuarioService } from 'src/modules/usuario/service/usuario.service';
import { UserRole } from 'src/modules/usuario/entity/usuario.entity';
import { ClubService } from 'src/modules/club/service/club.service';

@Injectable()
export class CanchaService {
    constructor(
        private readonly canchaRepository: CanchaRepository,
        private readonly usuarioService: UsuarioService,
        private readonly clubService: ClubService,



    ) { }

    async getAll(): Promise<Cancha[]> {
        return this.canchaRepository.findAll();
    }

    async getById(id: number): Promise<Cancha> {
        const cancha = await this.canchaRepository.findOneById(id);
        if (!cancha) throw new BadRequestException('Cancha no encontrada');
        return cancha;
    }

    async getByClub(idClub: number): Promise<Cancha[]> {
        return this.canchaRepository.findByClubId(idClub);
    }

    async createCancha(idUsuario: number, data: { nombre: string; tipo?: string; }): Promise<Cancha> {
        const user = await this.usuarioService.getUser(idUsuario);
        console.log('Usuario que crea la cancha:', user);
        if (!user || user.rol !== UserRole.CLUB) {
            throw new BadRequestException('Usuario no autorizado para crear canchas');
        }
        const club = await this.clubService.getClubByUsuario(idUsuario);
        if (!club) {
            throw new BadRequestException('El usuario no tiene un club asociado');
        }
        return this.canchaRepository.create({
            nombre: data.nombre,
            tipo: data.tipo || 'Estandar',
            idClub: club.id,
        });
    }

    async updateCancha(id: number, data: Partial<Cancha>): Promise<Cancha> {
        const cancha = await this.getById(id);
        Object.assign(cancha, data);
        return this.canchaRepository.save(cancha);
    }

    async deleteCancha(id: number): Promise<void> {
        return this.canchaRepository.deleteById(id);
    }

    async getByUsuario(idUsuario: number): Promise<any[]> {
        const user = await this.usuarioService.getUser(idUsuario);
        if (!user || user.rol !== UserRole.CLUB) {
            throw new BadRequestException('Usuario no autorizado para ver canchas');
        }
        const club = await this.clubService.getClubByUsuario(idUsuario);
        if (!club) {
            throw new BadRequestException('El usuario no tiene un club asociado');
        }
        const canchas = await this.canchaRepository.findByClubId(club.id);
        const ResponseClubDto: { id: number; nombre: string; tipo?: string }[] = [];

        for (const cancha of canchas) {
            ResponseClubDto.push({ id: cancha.id, nombre: cancha.nombre, tipo: cancha.tipo });
        }
        return ResponseClubDto;
    }
}
