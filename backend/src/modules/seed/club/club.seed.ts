import { DataSource } from 'typeorm';
import { Club } from '../../club/entity/club.entity';

export class ClubSeed {
    static async run(dataSource: DataSource) {
        const repo = dataSource.getRepository(Club);

        const clubs = [
            {
                idUsuario: 2, // Debe coincidir con un usuario de tipo CLUB
                nombreClub: 'Club Padel Buenos Aires',
                direccion: 'Av. Libertador 123',
                telefonoContacto: '03456-123456',
                reglasBasicas: 'Respetar horarios, limpieza de cancha, no fumar.',
                imagen: 'https://www.zonadepadel.es/blog/wp-content/uploads/2019/12/padel-social.jpg',
                idCiudad: 1, // Buenos Aires
            },
            {
                idUsuario: 3,
                nombreClub: 'Padel Córdoba',
                direccion: 'Calle Falsa 456',
                telefonoContacto: '011-6543-7890',
                reglasBasicas: 'Uso obligatorio de calzado adecuado, respetar turnos.',
                imagen: 'https://www.zonadepadel.es/blog/wp-content/uploads/2019/12/porque-gusta-el-padel.jpg',
                idCiudad: 2, // Córdoba
            },
            {
                idUsuario: 4,
                nombreClub: 'La Cancha Rosario',
                direccion: 'Boulevard Siempreviva 789',
                telefonoContacto: '0221-4321-5678',
                reglasBasicas: 'Cuidar las instalaciones, puntualidad en los turnos.',
                imagen: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRXmRMdDlhB1Ktpa6zj76hMH4zgW1CqcggPFA&s',
                idCiudad: 3, // Rosario
            },
            {
                idUsuario: 5,
                nombreClub: 'Elite Padel Mendoza',
                direccion: 'Av. Siempre Viva 742',
                telefonoContacto: '011-9876-5432',
                reglasBasicas: 'Reservas con 24 horas de anticipación, uso de equipamiento adecuado.',
                imagen: 'https://www.zonadepadel.es/blog/wp-content/uploads/2015/04/star-padel-club-de-padel.jpg',
                idCiudad: 4, // Mendoza
            },
            {
                idUsuario: 6,
                nombreClub: 'Concordia Padel Club',
                direccion: 'Calle Principal 500',
                telefonoContacto: '0345-567890',
                reglasBasicas: 'Respetar horarios y mantener limpieza.',
                imagen: 'https://www.zonadepadel.es/blog/wp-content/uploads/2015/04/club-de-padel-bela.jpg',
                idCiudad: 5, // Concordia
            },
            {
                idUsuario: 7,
                nombreClub: 'Padel Posadas',
                direccion: 'Av. San Martín 100',
                telefonoContacto: '0376-123456',
                reglasBasicas: 'Cumplir normas de higiene y seguridad.',
                imagen: 'https://www.zonadepadel.es/blog/wp-content/uploads/2015/10/marta-marrero-escuela-profesora-padel.jpg',
                idCiudad: 6, // Posadas
            },
            {
                idUsuario: 8,
                nombreClub: 'Club Padel Paraná',
                direccion: 'Av. Paraná 200',
                telefonoContacto: '0343-987654',
                reglasBasicas: 'Puntualidad en los turnos.',
                imagen: 'https://www.zonadepadel.es/blog/wp-content/uploads/2019/12/porque-gusta-el-padel.jpg',
                idCiudad: 7, // Paraná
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
