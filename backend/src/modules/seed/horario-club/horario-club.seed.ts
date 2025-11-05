import { DataSource } from 'typeorm';
import { HorarioClub } from '../../horarioClub/entity/horario-club.entity';

export class HorarioClubSeed {
    static async run(dataSource: DataSource) {
        const repo = dataSource.getRepository(HorarioClub);

        const diasSemana = [
            'Lunes',
            'Martes',
            'Miércoles',
            'Jueves',
            'Viernes',
            'Sábado',
            'Domingo'
        ];

        const horarios: Partial<HorarioClub>[] = [];

        // Generar 7 clubes con los mismos horarios
        for (let clubId = 1; clubId <= 7; clubId++) {
            diasSemana.forEach((dia, index) => {
                return horarios.push({
                    idHorario: (clubId - 1) * diasSemana.length + index + 1, // idHorario único
                    idClub: clubId,
                    diaSemana: dia,
                    horaInicio: '08:00:00',
                    horaFin: '11:00:00',
                    duracionTurno: 60,
                });
            });
        }

        console.log('⏳ Seeding horarios de clubes...');
        for (const data of horarios) {
            const exists = await repo.findOne({
                where: {
                    idClub: data.idClub,
                    diaSemana: data.diaSemana,
                },
            });

            if (!exists) {
                const horario = repo.create(data);
                await repo.save(horario);
            }
        }

        console.log('✅ Seed de horarios de clubes completado');
    }
}
