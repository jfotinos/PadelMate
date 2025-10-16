import { DataSource } from 'typeorm';
import { HorarioClub } from '../../horarioClub/entity/horario-club.entity';

export class HorarioClubSeed {
    static async run(dataSource: DataSource) {
        const repo = dataSource.getRepository(HorarioClub);

        const horarios = [
            {
                idHorario: 1,
                idClub: 1,
                diaSemana: 'Lunes',
                horaInicio: '08:00:00',
                horaFin: '18:00:00',
                duracionTurno: 60,


            },
            {
                idHorario: 2,
                idClub: 1,
                diaSemana: 'Martes',
                horaInicio: '08:00:00',
                horaFin: '18:00:00',
                duracionTurno: 60,


            },
            {
                idHorario: 3,
                idClub: 2,
                diaSemana: 'Miércoles',
                horaInicio: '09:00:00',
                horaFin: '17:00:00',
                duracionTurno: 45,


            },
            {
                idHorario: 4,
                idClub: 2,
                diaSemana: 'Jueves',
                horaInicio: '10:00:00',
                horaFin: '20:00:00',
                duracionTurno: 90,


            },
            {
                idHorario: 5,
                idClub: 3,
                diaSemana: 'Viernes',
                horaInicio: '08:30:00',
                horaFin: '19:00:00',
                duracionTurno: 60,


            },
            {
                idHorario: 6,
                idClub: 3,
                diaSemana: 'Sábado',
                horaInicio: '09:00:00',
                horaFin: '14:00:00',
                duracionTurno: 60,


            },
            {
                idHorario: 7,
                idClub: 4,
                diaSemana: 'Domingo',
                horaInicio: '10:00:00',
                horaFin: '13:00:00',
                duracionTurno: 60,


            },
        ];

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
