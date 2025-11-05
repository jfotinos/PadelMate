import { Injectable } from '@nestjs/common';
import { CiudadRepository } from '../repository/ciudad.repository';
import { CreateCiudadDto, UpdateCiudadDto } from '../dto/ciudad.dto';


@Injectable()
export class CiudadService {
    constructor(private readonly ciudadRepository: CiudadRepository) { }

    create(dto: CreateCiudadDto) {
        return this.ciudadRepository.createCiudad(dto);
    }

    findAll() {
        return this.ciudadRepository.getAll();
    }

    findOne(id: number) {
        return this.ciudadRepository.getById(id);
    }

    update(id: number, dto: UpdateCiudadDto) {
        return this.ciudadRepository.updateCiudad(id, dto);
    }

    remove(id: number) {
        return this.ciudadRepository.deleteCiudad(id);
    }
}
