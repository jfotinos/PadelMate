import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { HorarioClub } from '../entity/horario-club.entity';
import { HorarioClubInterface } from '../interface/horario-club-repository.interface';


@Injectable()
export class HorarioClubService {
    constructor(
        @InjectRepository(HorarioClub)
        private readonly horarioClubRepository: Repository<HorarioClub>,
    ) { }

    async findAll(): Promise<HorarioClub[]> {
        return await this.horarioClubRepository.find({ relations: ['club'] });
    }

    async findById(id: number): Promise<HorarioClub> {
        const horario = await this.horarioClubRepository.findOne({
            where: { idHorario: id },
            relations: ['club'],
        });
        if (!horario) throw new NotFoundException(`HorarioClub con ID ${id} no encontrado`);
        return horario;
    }

    async findByClub(idClub: number): Promise<HorarioClub[]> {
        return await this.horarioClubRepository.find({
            where: { idClub },
            relations: ['club'],
        });
    }

    async create(data: HorarioClubInterface): Promise<HorarioClub> {
        const nuevo = this.horarioClubRepository.create(data);
        return await this.horarioClubRepository.save(nuevo);
    }

    async update(id: number, data: Partial<HorarioClubInterface>): Promise<HorarioClub> {
        const horario = await this.findById(id);
        Object.assign(horario, data);
        return await this.horarioClubRepository.save(horario);
    }

    async delete(id: number): Promise<void> {
        const result = await this.horarioClubRepository.delete(id);
        if (result.affected === 0) {
            throw new NotFoundException(`HorarioClub con ID ${id} no encontrado`);
        }
    }
}
