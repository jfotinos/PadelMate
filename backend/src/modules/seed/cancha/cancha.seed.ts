
import { DataSource } from 'typeorm';
import { Cancha } from '../../cancha/entity/cancha.entity';


export class CanchaSeed {
    static async run(dataSource: DataSource) {
        const repo = dataSource.getRepository(Cancha);

        const canchas = [
            {
                id: 1,
                idClub: 1, // Debe coincidir con un club existente
                nombre: 'Cancha Central',
                tipo: 'Padel', //
                cubierta: true,
            },
            {
                id: 2,
                idClub: 1,
                nombre: 'Cancha Lateral',
                tipo: 'Padel',
                cubierta: false,
            },

        ];

        for (const canchaData of canchas) {
            const exists = await repo.findOneBy({ id: canchaData.id });
            if (!exists) {
                const cancha = repo.create(canchaData);
                await repo.save(cancha);
            }
        }

        console.log('✅ Seed de canchas completado');
    }
}
