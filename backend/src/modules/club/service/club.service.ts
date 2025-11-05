import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { ClubRepository } from '../repository/club.repository';

import { Club } from '../entity/club.entity';
import { ResponseClubDto, CreateClubDto } from '../dto/club.dto';


@Injectable()
export class ClubService {
    constructor(private readonly clubRepository: ClubRepository) { }

    async getAllClubs(): Promise<ResponseClubDto[]> {
        const clubs: Club[] = await this.clubRepository.findAll();
        return clubs.map((club) => ResponseClubDto.fromEntity(club));
    }

    async getClubByUsuario(idUsuario: number): Promise<ResponseClubDto> {
        const club: Club = await this.clubRepository.findByUsuarioId(idUsuario);
        return ResponseClubDto.fromEntity(club);
    }

    async getClubById(id: number): Promise<ResponseClubDto> {
        const club: Club = await this.clubRepository.findOne({ where: { id } });
        if (!club) throw new NotFoundException(`No se encontró club con ID ${id}`);
        return ResponseClubDto.fromEntity(club);
    }

    async createClub(dto: CreateClubDto): Promise<ResponseClubDto> {
        if (!dto.nombreClub) {
            throw new BadRequestException('El nombre del club es obligatorio');
        }

        const club = await this.clubRepository.createClub(dto as any);
        return ResponseClubDto.fromEntity(club);
    }

    async updateClub(id: number, dto: CreateClubDto): Promise<ResponseClubDto> {
        const updatedClub = await this.clubRepository.updateClub(id, dto as any);
        return ResponseClubDto.fromEntity(updatedClub);
    }

    async deleteClub(id: number): Promise<void> {
        await this.clubRepository.deleteClub(id);
    }
}
