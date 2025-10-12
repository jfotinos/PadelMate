// src/modules/reserva/service/reserva.service.ts
import { Injectable, BadRequestException } from '@nestjs/common';
import { ReservaRepository } from '../repository/reserva.repository';
import { CreateReservaDto } from '../dto/reserva.dto';
import { Reserva } from '../entities/reserva.entity';
import { EstadoReserva } from '../entities/reserva.entity';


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
        // Verificar límite de 2 reservas activas por día para el usuario
        const userId = dto.idUsuario;
        const currentDate = new Date();
        const startOfDay = new Date(currentDate.getFullYear(), currentDate.getMonth(), currentDate.getDate());
        const endOfDay = new Date(currentDate.getFullYear(), currentDate.getMonth(), currentDate.getDate(), 23, 59, 59);

        const activeReservations = await this.reservaRepository.countActiveReservationsByUserAndDay(
            userId,
            startOfDay,
            endOfDay
        );

        if (activeReservations >= 2) {
            throw new BadRequestException('Has alcanzado el límite de 2 reservas por día. No puedes crear más reservas hoy.');
        }

        try {
            return await this.reservaRepository.create(dto);
        } catch (error) {
            throw new BadRequestException(error.message);
        }
    }

    async getReservasByUsuarioMes(userId: number, year: number, month: number): Promise<Reserva[]> {
        const startOfMonth = new Date(year, month - 1, 1);
        const endOfMonth = new Date(year, month, 0, 23, 59, 59);

        return await this.reservaRepository.findByUserAndDateRange(userId, startOfMonth, endOfMonth);
    }

    async deleteReserva(id: number): Promise<void> {
        return this.reservaRepository.deleteById(id);
    }
}
