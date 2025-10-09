// src/modules/reserva/service/reserva.service.ts
import { Injectable, BadRequestException } from '@nestjs/common';
import { ReservaRepository } from '../repository/reserva.repository';
import { CreateReservaDto } from '../dto/reserva.dto';
import { Reserva } from '../entities/reserva.entity';


@Injectable()
export class ReservaService {
    constructor(private readonly reservaRepository: ReservaRepository) { }

    async getAll(): Promise<Reserva[]> {
        return this.reservaRepository.findAll();
    }

    async getById(id: number): Promise<Reserva> {
        return this.reservaRepository.findOneById(id);
    }

    async createReserva(dto: CreateReservaDto): Promise<Reserva> {

        try {
            return await this.reservaRepository.create(dto);
        } catch (error) {
            throw new BadRequestException(error.message);
        }
    }

    async deleteReserva(id: number): Promise<void> {
        return this.reservaRepository.deleteById(id);
    }
}
