import { Injectable, InternalServerErrorException, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { IClubRepository } from '../interface/club-repository.interface';
import { Club } from '../entity/club.entity';

@Injectable()
export class ClubRepository implements IClubRepository {
  constructor(
    @InjectRepository(Club)
    private readonly clubRepository: Repository<Club>,
  ) { }

  async findAll(): Promise<Club[]> {
    try {
      return await this.clubRepository.find({
        relations: ['usuario', 'canchas', 'horarios'],
      });
    } catch (error) {
      throw new InternalServerErrorException('Error al obtener los clubes');
    }
  }

  async findOneById(id: number): Promise<Club | null> {
    try {
      const club = await this.clubRepository.findOne({
        where: { id },
        relations: ['usuario', 'canchas', 'horarios'],
      });

      if (!club) {
        throw new NotFoundException(`No se encontró el club con ID ${id}`);
      }

      return club;
    } catch (error) {
      if (error instanceof NotFoundException) throw error;
      throw new InternalServerErrorException('Error al obtener el club por ID');
    }
  }

  async findByUsuarioId(idUsuario: number): Promise<Club | null> {
    try {
      const club = await this.clubRepository.findOne({
        where: { idUsuario },
        relations: ['usuario', 'canchas', 'horarios'],
      });

      if (!club) {
        throw new NotFoundException(`No se encontró club asociado al usuario con ID ${idUsuario}`);
      }

      return club;
    } catch (error) {
      if (error instanceof NotFoundException) throw error;
      throw new InternalServerErrorException('Error al obtener el club por usuario');
    }
  }

  async create(data: Partial<Club>): Promise<Club> {
    try {
      const newClub = this.clubRepository.create(data);
      return await this.clubRepository.save(newClub);
    } catch (error) {
      throw new InternalServerErrorException('Error al crear el club');
    }
  }

  async save(club: Club): Promise<Club> {
    try {
      return await this.clubRepository.save(club);
    } catch (error) {
      throw new InternalServerErrorException('Error al guardar el club');
    }
  }

  async deleteById(id: number): Promise<void> {
    try {
      const result = await this.clubRepository.delete(id);
      if (result.affected === 0) {
        throw new NotFoundException(`No se encontró el club con ID ${id} para eliminar`);
      }
    } catch (error) {
      if (error instanceof NotFoundException) throw error;
      throw new InternalServerErrorException('Error al eliminar el club');
    }
  }
}
