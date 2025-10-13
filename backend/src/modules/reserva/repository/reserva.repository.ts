// src/modules/reserva/repository/reserva.repository.ts
import { Injectable, InternalServerErrorException, NotFoundException } from '@nestjs/common';
import { Repository, Between } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { Reserva, EstadoReserva } from '../entities/reserva.entity';


@Injectable()
export class ReservaRepository {
  constructor(
    @InjectRepository(Reserva)
    private readonly reservaRepo: Repository<Reserva>,
  ) { }

  async findAll(): Promise<Reserva[]> {
    try {
      return await this.reservaRepo.find({ relations: ['turno', 'jugador'] });
    } catch (error) {
      throw new InternalServerErrorException('Error al obtener reservas');
    }
  }

  async findOneById(id: number): Promise<Reserva> {
    try {
      const reserva = await this.reservaRepo.findOne({ where: { id }, relations: ['turno', 'jugador'] });
      if (!reserva) throw new NotFoundException(`No se encontró la reserva con ID ${id}`);
      return reserva;
    } catch (error) {
      if (error instanceof NotFoundException) throw error;
      throw new InternalServerErrorException('Error al obtener la reserva');
    }
  }

  async create(data: Partial<Reserva>): Promise<Reserva> {
    try {
      const reserva = this.reservaRepo.create(data);
      return await this.reservaRepo.save(reserva);
    } catch (error) {
      throw new InternalServerErrorException('Error al crear la reserva');
    }
  }

  async deleteById(id: number): Promise<void> {
    try {
      const result = await this.reservaRepo.delete(id);
      if (result.affected === 0) throw new NotFoundException(`No se encontró la reserva con ID ${id}`);
    } catch (error) {
      if (error instanceof NotFoundException) throw error;
      throw new InternalServerErrorException('Error al eliminar la reserva');
    }
  }

  async countActiveReservationsByUserAndDay(userId: number, startDate: Date, endDate: Date): Promise<number> {
    try {
      return await this.reservaRepo.count({
        where: {
          jugador: { usuario: {id: userId } },
          estado: EstadoReserva.ACTIVA,
          fechaReserva: Between(startDate, endDate),
        },
      });
    } catch (error) {
      throw new InternalServerErrorException('Error al contar reservas activas');
    }
  }

  async findByUserAndDateRange(userId: number, startDate: Date, endDate: Date): Promise<Reserva[]> {
    try {
      return await this.reservaRepo.find({
        where: {
          jugador: { usuario: {id: userId } },
          fechaReserva: Between(startDate, endDate),
        },
        relations: ['turno', 'jugador'],
      });
    } catch (error) {
      throw new InternalServerErrorException('Error al obtener reservas por usuario y rango de fechas');
    }
  }
}
