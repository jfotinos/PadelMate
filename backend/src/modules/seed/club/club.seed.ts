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
                reglasBasicas: 'Respetar horarios, limpieza de cancha, no fumar.',
                imgen: 'https://tse2.mm.bing.net/th/id/OIP.IHTU8bsU1qYPPldx3bwW2wHaHa?pid=Api',
                ciudad: 'Paraná',
            },
            {
                id: 2,
                idUsuario: 3, // Debe coincidir con un usuario de tipo CLUB
                nombreClub: 'Padel Center',
                direccion: 'Calle Falsa 456',
                telefonoContacto: '011-6543-7890',
                reglasBasicas: 'Uso obligatorio de calzado adecuado, respetar turnos.',
                imgen: 'https://tse3.mm.bing.net/th/id/OIP.7lJJYVQKkNkejdctuoj31gHaEa?pid=Api',
                ciudad: 'Paraná',
            },
            {
                id: 3,
                idUsuario: 4, // Debe coincidir con un usuario de tipo CLUB
                nombreClub: 'La Cancha Padel',
                direccion: 'Boulevard Siempreviva 789',
                telefonoContacto: '0221-4321-5678',
                reglasBasicas: 'Cuid las instalaciones, puntualidad en los turnos.',
                imgen: 'https://tse3.mm.bing.net/th/id/OIP.QbmUaDXRa4pd87UH5yIxDQHaDv?pid=Api',
                ciudad: 'Paraná',
            },
            {
                id: 4,
                idUsuario: 5, // Debe coincidir con un usuario de tipo CLUB         
                nombreClub: 'Elite Padel Club',
                direccion: 'Av. Siempre Viva 742',
                telefonoContacto: '011-9876-5432',
                reglasBasicas: 'Reservas con 24 horas de anticipación, uso de equipamiento adecuado.',
                imgen: 'https://tse1.mm.bing.net/th/id/OIP.pXYvbkOBO4EfQ6j8UclXawHaE8?pid=Api',
                ciudad: 'Paraná',
            },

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
