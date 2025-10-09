// src/modules/cancha/service/cancha.service.ts
import { Injectable, BadRequestException } from '@nestjs/common';
import { CanchaRepository } from '../repository/cancha.repository';
import { Cancha } from '../entity/cancha.entity';

@Injectable()
export class CanchaService {
    constructor(private readonly canchaRepository: CanchaRepository) { }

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

    async createCancha(data: Partial<Cancha>): Promise<Cancha> {
        // Opcional: verificar duplicados por nombre dentro del mismo club
        if (typeof data.idClub !== 'number') {
            throw new BadRequestException('El idClub es requerido');
        }
        const existentes = await this.canchaRepository.findByClubId(data.idClub);
        if (existentes.find(c => c.nombre === data.nombre)) {
            throw new BadRequestException('Ya existe una cancha con ese nombre en este club');
        }

        return this.canchaRepository.create(data);
    }

    async updateCancha(id: number, data: Partial<Cancha>): Promise<Cancha> {
        const cancha = await this.getById(id);
        Object.assign(cancha, data);
        return this.canchaRepository.save(cancha);
    }

    async deleteCancha(id: number): Promise<void> {
        return this.canchaRepository.deleteById(id);
    }
}
