// src/modules/cancha/repository/cancha.repository.ts
import { Injectable, InternalServerErrorException, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Cancha } from '../entity/cancha.entity';
import { ICanchaRepository } from '../interface/cancha-repository.interface';

@Injectable()
export class CanchaRepository implements ICanchaRepository {
  constructor(
    @InjectRepository(Cancha)
    private readonly canchaRepository: Repository<Cancha>,
  ) {}

  async findAll(): Promise<Cancha[]> {
    try {
      return await this.canchaRepository.find({ relations: ['club', 'turnos'] });
    } catch (error) {
      throw new InternalServerErrorException('Error al obtener las canchas');
    }
  }

  async findOneById(id: number): Promise<Cancha | null> {
    try {
      const cancha = await this.canchaRepository.findOne({
        where: { id },
        relations: ['club', 'turnos'],
      });
      if (!cancha) throw new NotFoundException(`No se encontró la cancha con ID ${id}`);
      return cancha;
    } catch (error) {
      if (error instanceof NotFoundException) throw error;
      throw new InternalServerErrorException('Error al obtener la cancha por ID');
    }
  }

  async findByClubId(idClub: number): Promise<Cancha[]> {
    try {
      return await this.canchaRepository.find({
        where: { idClub },
        relations: ['club', 'turnos'],
      });
    } catch (error) {
      throw new InternalServerErrorException('Error al obtener las canchas del club');
    }
  }

  async create(data: Partial<Cancha>): Promise<Cancha> {
    try {
      const cancha = this.canchaRepository.create(data);
      return await this.canchaRepository.save(cancha);
    } catch (error) {
      throw new InternalServerErrorException('Error al crear la cancha');
    }
  }

  async save(cancha: Cancha): Promise<Cancha> {
    try {
      return await this.canchaRepository.save(cancha);
    } catch (error) {
      throw new InternalServerErrorException('Error al guardar la cancha');
    }
  }

  async deleteById(id: number): Promise<void> {
    try {
      const result = await this.canchaRepository.delete(id);
      if (result.affected === 0) {
        throw new NotFoundException(`No se encontró la cancha con ID ${id} para eliminar`);
      }
    } catch (error) {
      if (error instanceof NotFoundException) throw error;
      throw new InternalServerErrorException('Error al eliminar la cancha');
    }
  }
}
