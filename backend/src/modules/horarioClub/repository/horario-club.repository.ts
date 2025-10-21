import { EntityRepository, Repository } from 'typeorm';
import { HorarioClub } from '../entity/horario-club.entity';

@EntityRepository(HorarioClub)
export class HorarioClubRepository extends Repository<HorarioClub> {
    /**
     * Obtiene todos los horarios con su relación al club
     */
    async findAll(): Promise<HorarioClub[]> {
        return this.find({ relations: ['club'] });
    }

    /**
     * Busca un horario por su ID
     */
    async findById(id: number): Promise<HorarioClub | null> {
        return this.findOne({
            where: { idHorario: id },
            relations: ['club'],
        });
    }

    /**
     * Obtiene todos los horarios de un club en particular
     */
    async findByClub(idClub: number): Promise<HorarioClub[]> {
        return this.find({
            where: { idClub },
            relations: ['club'],
        });
    }

    /**
     * Crea y guarda un nuevo horario
     */
    async createHorario(data: Partial<HorarioClub>): Promise<HorarioClub> {
        const horario = this.create(data);
        return this.save(horario);
    }

    /**
     * Actualiza un horario existente
     */
    async updateHorario(id: number, data: Partial<HorarioClub>): Promise<HorarioClub> {
        const horario = await this.findById(id);
        if (!horario) {
            throw new Error(`HorarioClub con ID ${id} no encontrado`);
        }
        Object.assign(horario, data);
        return this.save(horario);
    }

    /**
     * Elimina un horario por su ID
     */
    async deleteHorario(id: number): Promise<void> {
        await this.delete(id);
    }
}
