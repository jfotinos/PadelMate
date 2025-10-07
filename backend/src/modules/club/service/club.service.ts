import { Injectable, BadRequestException } from '@nestjs/common';
import { ClubRepository } from '../repository/club.repository';
import { CreateClubDto } from '../dto/club.dto';
import { Club } from '../entity/club.entity';

@Injectable()
export class ClubService {
    constructor(private readonly clubRepository: ClubRepository) { }

    async getClubByUsuario(idUsuario: number): Promise<Club> {
        const club = await this.clubRepository.findByUsuarioId(idUsuario);
        if (!club) {
            throw new BadRequestException('El usuario no tiene un club asociado');
        }
        return club;
    }

    async registerClub(idUsuario: number, dto: CreateClubDto): Promise<Club> {
        const existingClub = await this.clubRepository.findByUsuarioId(idUsuario);
        if (existingClub) {
            throw new BadRequestException('El usuario ya tiene un club registrado');
        }

        const nuevoClub = await this.clubRepository.create({
            ...dto,
            idUsuario,
        });
        return nuevoClub;
    }

    async getAll(): Promise<Club[]> {
        return this.clubRepository.findAll();
    }

    async getById(id: number): Promise<Club> {
        const club = await this.clubRepository.findOneById(id);
        if (!club) {
            throw new BadRequestException('Club no encontrado');
        }
        return club;
    }
}
