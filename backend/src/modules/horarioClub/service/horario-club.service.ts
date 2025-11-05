import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { HorarioClub } from '../entity/horario-club.entity';
import { HorarioClubInterface } from '../interface/horario-club-repository.interface';
import { HorarioClubRepository } from '../repository/horario-club.repository';
import { UpdateHorarioClubDto } from '../dto/horario-club.dto';
import { UsuarioService } from 'src/modules/usuario/service/usuario.service';
import { UserRole } from 'src/modules/usuario/entity/usuario.entity';
import { ResponseUsuarioDto } from 'src/modules/usuario/dto/usuario.dto';
import { ClubService } from 'src/modules/club/service/club.service';


@Injectable()
export class HorarioClubService {

    constructor(
        @InjectRepository(HorarioClub)
        private readonly horarioClubRepository: Repository<HorarioClub>,
        private readonly horarioRepository: HorarioClubRepository,
        private readonly usuarioService: UsuarioService,
        private readonly clubService: ClubService,

    ) { }

    async findAll(): Promise<HorarioClub[]> {
        return await this.horarioClubRepository.find({ relations: ['club'] });
    }

    async findById(id: number): Promise<HorarioClub> {
        const horario = await this.horarioClubRepository.findOne({
            where: { idHorario: id },
            relations: ['club'],
        });
        if (!horario) throw new NotFoundException(`HorarioClub con ID ${id} no encontrado`);
        return horario;
    }

    async findByClub(idClub: number): Promise<HorarioClub[]> {
        return await this.horarioClubRepository.find({
            where: { idClub },
            relations: ['club'],
        });
    }

    async create(data: HorarioClubInterface): Promise<HorarioClub> {
        const nuevo = this.horarioClubRepository.create(data);
        return await this.horarioClubRepository.save(nuevo);
    }

    async update(id: number, data: Partial<HorarioClubInterface>): Promise<HorarioClub> {
        const horario = await this.findById(id);
        Object.assign(horario, data);
        return await this.horarioClubRepository.save(horario);
    }

    async delete(id: number): Promise<void> {
        const result = await this.horarioClubRepository.delete(id);
        if (result.affected === 0) {
            throw new NotFoundException(`HorarioClub con ID ${id} no encontrado`);
        }
    }


    async UpdateHorarios(idUsuario: number, body: UpdateHorarioClubDto): Promise<void> {

        const user: ResponseUsuarioDto = await this.usuarioService.getUser(idUsuario);

        if (!user || user.rol !== UserRole.CLUB) {
            throw new NotFoundException(`Usuario invalido para actualizar horarios`);
        }

        const club = await this.clubService.getClubByUsuario(idUsuario);

        await this.horarioRepository.deleteByClub(club.id)

        for (const horario of body.horarios) {
            console.log(horario);
            const nuevoHorario: HorarioClubInterface = {
                idClub: club.id,
                diaSemana: horario.dia as HorarioClubInterface['diaSemana'],
                horaInicio: horario.horaInicio,
                horaFin: horario.horaFin,
                duracionTurno: horario.duracion,
            };
            await this.create(nuevoHorario);
        }
    }


}
