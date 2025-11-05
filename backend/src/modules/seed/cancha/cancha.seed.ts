// src/modules/cancha/seed/cancha.seed.ts
import { DataSource } from 'typeorm';
import { Cancha } from '../../cancha/entity/cancha.entity';
import { Club } from '../../club/entity/club.entity';

export class CanchaSeed {
    static async run(dataSource: DataSource) {
        const repo = dataSource.getRepository(Cancha);
        const clubRepo = dataSource.getRepository(Club);

        // Obtenemos los clubes
        const clubes = await clubRepo.find(); // trae todos los clubes ya insertados

        for (const club of clubes) {
            const canchas = [
                { nombre: 'Cancha Central', tipo: 'Padel', cubierta: true },
                { nombre: 'Cancha Lateral', tipo: 'Padel', cubierta: false },
            ];

            for (const canchaData of canchas) {
                const exists = await repo.findOne({
                    where: { idClub: club.id, nombre: canchaData.nombre },
                });
                if (!exists) {
                    const cancha = repo.create({
                        ...canchaData,
                        idClub: club.id, // usamos el id real de MySQL
                    });
                    await repo.save(cancha);
                }
            }
        }

        console.log('✅ Seed de canchas completado');
    }
}
