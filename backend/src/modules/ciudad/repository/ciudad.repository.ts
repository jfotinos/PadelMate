import { Injectable, NotFoundException, InternalServerErrorException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ICiudadRepository } from '../interface/ciudad-repository.interface';
import { Ciudad } from '../entity/ciudad.entity';
import { CreateCiudadDto, UpdateCiudadDto } from '../dto/ciudad.dto';


@Injectable()
export class CiudadRepository implements ICiudadRepository {
  constructor(
    @InjectRepository(Ciudad)
    private readonly ciudadRepo: Repository<Ciudad>,
  ) { }

  async createCiudad(dto: CreateCiudadDto): Promise<Ciudad> {
    try {
      const ciudad = this.ciudadRepo.create(dto);
      return await this.ciudadRepo.save(ciudad);
    } catch (error) {
      throw new InternalServerErrorException('Error al crear la ciudad');
    }
  }

  async getAll(): Promise<Ciudad[]> {
    return await this.ciudadRepo.find();
  }

  async getById(id: number): Promise<Ciudad> {
    const ciudad = await this.ciudadRepo.findOne({ where: { idCiudad: id } });
    if (!ciudad) throw new NotFoundException('Ciudad no encontrada');
    return ciudad;
  }

  async updateCiudad(id: number, dto: UpdateCiudadDto): Promise<Ciudad> {
    const ciudad = await this.getById(id);
    Object.assign(ciudad, dto);
    return await this.ciudadRepo.save(ciudad);
  }

  async deleteCiudad(id: number): Promise<void> {
    const result = await this.ciudadRepo.delete(id);
    if (result.affected === 0) throw new NotFoundException('Ciudad no encontrada');
  }
}
