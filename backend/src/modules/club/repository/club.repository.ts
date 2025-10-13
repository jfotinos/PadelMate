import { Injectable, NotFoundException, InternalServerErrorException } from '@nestjs/common';
import { DataSource, Repository } from 'typeorm';
import { Club } from '../entity/club.entity';

@Injectable()
export class ClubRepository {
  findOne(arg0: { where: { id: number; }; }): Club | PromiseLike<Club> {
    throw new Error('Method not implemented.');
  }
  private readonly clubRepository: Repository<Club>;

  constructor(private readonly dataSource: DataSource) {
    this.clubRepository = this.dataSource.getRepository(Club);
  }

  async findAll(): Promise<Club[]> {
    try {
      return await this.clubRepository.find({
        relations: ['usuario', 'canchas', 'horarios', 'ciudad'],
      });
    } catch (error) {
      throw new InternalServerErrorException('Error al obtener los clubes');
    }
  }


  async findByUsuarioId(idUsuario: number): Promise<Club> {
    try {
      const club = await this.clubRepository.findOne({
        where: { idUsuario },
        relations: ['usuario', 'canchas', 'horarios', 'ciudad'],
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


  async createClub(clubData: Partial<Club>): Promise<Club> {
    try {
      const club = this.clubRepository.create(clubData);
      return await this.clubRepository.save(club);
    } catch (error) {
      throw new InternalServerErrorException('Error al crear el club');
    }
  }


  async updateClub(id: number, updateData: Partial<Club>): Promise<Club> {
    try {
      const club = await this.clubRepository.findOne({ where: { id }, relations: ['ciudad'] });
      if (!club) {
        throw new NotFoundException(`No se encontró club con ID ${id}`);
      }

      Object.assign(club, updateData);
      return await this.clubRepository.save(club);
    } catch (error) {
      if (error instanceof NotFoundException) throw error;
      throw new InternalServerErrorException('Error al actualizar el club');
    }
  }


  async deleteClub(id: number): Promise<void> {
    try {
      const result = await this.clubRepository.delete(id);
      if (result.affected === 0) {
        throw new NotFoundException(`No se encontró club con ID ${id}`);
      }
    } catch (error) {
      if (error instanceof NotFoundException) throw error;
      throw new InternalServerErrorException('Error al eliminar el club');
    }
  }
}
