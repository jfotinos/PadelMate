import { Injectable, NotFoundException, InternalServerErrorException } from '@nestjs/common';
import { DataSource, Repository } from 'typeorm';
import { Jugador } from '../entities/jugador.entity';

@Injectable()
export class JugadorRepository {
  private readonly jugadorRepository: Repository<Jugador>;

  constructor(private readonly dataSource: DataSource) {
    this.jugadorRepository = this.dataSource.getRepository(Jugador);
  }

 
  async findAll(): Promise<Jugador[]> {
    try {
      return await this.jugadorRepository.find({
        relations: ['usuario', 'detalles'],
      });
    } catch (error) {
      throw new InternalServerErrorException('Error al obtener los jugadores');
    }
  }

  async findById(id: number): Promise<Jugador> {
    try {
      const jugador = await this.jugadorRepository.findOne({
        where: { id },
        relations: ['usuario', 'detalles'],
      });

      if (!jugador) {
        throw new NotFoundException(`No se encontró jugador con ID ${id}`);
      }

      return jugador;
    } catch (error) {
      if (error instanceof NotFoundException) throw error;
      throw new InternalServerErrorException('Error al obtener el jugador por ID');
    }
  }

  async findByUsuarioId(idUsuario: number): Promise<Jugador> {
    try {
      const jugador = await this.jugadorRepository.findOne({
        where: { idUsuario },
        relations: ['usuario', 'detalles'],
      });

      if (!jugador) {
        throw new NotFoundException(`No se encontró jugador asociado al usuario con ID ${idUsuario}`);
      }

      return jugador;
    } catch (error) {
      if (error instanceof NotFoundException) throw error;
      throw new InternalServerErrorException('Error al obtener el jugador por usuario');
    }
  }

  async createJugador(jugadorData: Partial<Jugador>): Promise<Jugador> {
    try {
      const jugador = this.jugadorRepository.create(jugadorData);
      return await this.jugadorRepository.save(jugador);
    } catch (error) {
      throw new InternalServerErrorException('Error al crear el jugador');
    }
  }

  async updateJugador(id: number, updateData: Partial<Jugador>): Promise<Jugador> {
    try {
      const jugador = await this.jugadorRepository.findOne({
        where: { id },
        relations: ['usuario', 'detalles'],
      });

      if (!jugador) {
        throw new NotFoundException(`No se encontró jugador con ID ${id}`);
      }

      Object.assign(jugador, updateData);
      return await this.jugadorRepository.save(jugador);
    } catch (error) {
      if (error instanceof NotFoundException) throw error;
      throw new InternalServerErrorException('Error al actualizar el jugador');
    }
  }


  async deleteJugador(id: number): Promise<void> {
    try {
      const result = await this.jugadorRepository.delete(id);
      if (result.affected === 0) {
        throw new NotFoundException(`No se encontró jugador con ID ${id}`);
      }
    } catch (error) {
      if (error instanceof NotFoundException) throw error;
      throw new InternalServerErrorException('Error al eliminar el jugador');
    }
  }
}
