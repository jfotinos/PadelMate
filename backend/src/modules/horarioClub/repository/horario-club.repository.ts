import { Repository } from 'typeorm';
import { HorarioClub } from '../entity/horario-club.entity';
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';

@Injectable()
export class HorarioClubRepository {
    constructor(
        @InjectRepository(HorarioClub)
        private readonly repo: Repository<HorarioClub>,
    ) { }

    async findAll(): Promise<HorarioClub[]> {
        return this.repo.find({ relations: ['club'] });
    }

    async findById(id: number): Promise<HorarioClub | null> {
        return this.repo.findOne({
            where: { idHorario: id },
            relations: ['club'],
        });
    }

    async findByClub(idClub: number): Promise<HorarioClub[]> {
        return this.repo.find({
            where: { idClub },
            relations: ['club'],
        });
    }

    async createHorario(data: Partial<HorarioClub>): Promise<HorarioClub> {
        const horario = this.repo.create(data);
        return this.repo.save(horario);
    }

    async updateHorario(id: number, data: Partial<HorarioClub>): Promise<HorarioClub> {
        const horario = await this.findById(id);
        if (!horario) throw new Error(`HorarioClub con ID ${id} no encontrado`);
        Object.assign(horario, data);
        return this.repo.save(horario);
    }

    async deleteHorario(id: number): Promise<void> {
        await this.repo.delete(id);
    }

    //Eliminar todos los horarios de un club
    async deleteByClub(idClub: number): Promise<{ deleted: boolean }> {
        try {
            await this.repo.delete({ idClub });
            return { deleted: true };
        } catch (error) {
            console.error('Error al eliminar horarios por club:', error);
            return { deleted: false };
        }
    }
}
