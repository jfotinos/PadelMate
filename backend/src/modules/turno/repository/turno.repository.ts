import {
  Injectable,
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Turno } from '../entity/turno.entity';
import { TipoTurno } from '../entity/turno.entity';

@Injectable()
export class TurnoRepository {
  constructor(
    @InjectRepository(Turno)
    private readonly turnoRepository: Repository<Turno>,
  ) { }

  async findAll(): Promise<Turno[]> {
    try {
      return await this.turnoRepository.find();
    } catch (error) {
      throw new InternalServerErrorException('Error al obtener los turnos');
    }
  }

  async findOneById(id: number): Promise<Turno> {
    try {
      const turno = await this.turnoRepository.findOne({
        where: { id },
        relations: ['cancha', 'detalles'],
      });

      if (!turno) {
        throw new NotFoundException(`No se encontró el turno con ID ${id}`);
      }

      return turno;
    } catch (error) {
      if (error instanceof NotFoundException) throw error;
      throw new InternalServerErrorException('Error al obtener el turno por ID');
    }
  }

  async findByCanchaAndFecha(
    idCancha: number,
    fecha: string,
  ): Promise<Turno[]> {
    try {
      return await this.turnoRepository.find({
        where: { idCancha, fecha },
        relations: ['cancha', 'detalles'],
      });
    } catch (error) {
      throw new InternalServerErrorException(
        'Error al obtener los turnos por cancha y fecha',
      );
    }
  }

  async findByTipo(tipo: TipoTurno): Promise<Turno[]> {
    try {
      return await this.turnoRepository.find({
        where: { tipo },
        relations: ['cancha', 'detalles'],
      });
    } catch (error) {
      throw new InternalServerErrorException('Error al obtener los turnos por tipo');
    }
  }

  async create(data: Partial<Turno>): Promise<Turno> {
    try {
      const newTurno = this.turnoRepository.create(data);
      return await this.turnoRepository.save(newTurno);
    } catch (error) {
      throw new InternalServerErrorException('Error al crear el turno');
    }
  }

  async save(turno: Turno): Promise<Turno> {
    try {
      return await this.turnoRepository.save(turno);
    } catch (error) {
      throw new InternalServerErrorException('Error al guardar el turno');
    }
  }

  async deleteById(id: number): Promise<void> {
    try {
      const result = await this.turnoRepository.delete(id);
      if (result.affected === 0) {
        throw new NotFoundException(`No se encontró el turno con ID ${id} para eliminar`);
      }
    } catch (error) {
      if (error instanceof NotFoundException) throw error;
      throw new InternalServerErrorException('Error al eliminar el turno');
    }
  }

  async findByClubAndFecha(idClub: number, fecha: string): Promise<Turno[]> {
    try {
      return await this.turnoRepository
        .createQueryBuilder('turno')
        .innerJoinAndSelect('turno.cancha', 'cancha')
        .where('cancha.idClub = :idClub', { idClub })
        .andWhere('turno.fecha = :fecha', { fecha })
        .getMany();
    } catch (error) {
      throw new InternalServerErrorException('Error al obtener los turnos por club y fecha');
    }
  }
}
