// src/modules/club/seed/club.seed.ts
import { DataSource } from 'typeorm';
import { Club } from '../../club/entity/club.entity';

export class ClubSeed {
    static async run(dataSource: DataSource) {
        const repo = dataSource.getRepository(Club);

        const clubs = [
            {
                id: 1,
                idUsuario: 2, // Debe coincidir con un usuario de tipo CLUB
                nombreClub: 'Club Padel Paraná',
                direccion: 'Av. Libertador 123',
                telefonoContacto: '03456-123456',
                precioHora: 1500.0,
                reglasBasicas: 'Respetar horarios, limpieza de cancha, no fumar.',
            },
            // Agregá más clubs si querés
        ];

        for (const clubData of clubs) {
            const exists = await repo.findOneBy({ idUsuario: clubData.idUsuario });
            if (!exists) {
                const club = repo.create(clubData);
                await repo.save(club);
            }
        }

        console.log('✅ Seed de clubes completado');
    }
}
