import { DataSource } from 'typeorm';
import { Jugador } from '../../jugador/entities/jugador.entity';

export class JugadorSeed {
    static async run(dataSource: DataSource) {
        const repo = dataSource.getRepository(Jugador);

        const jugadores = [
            {
                idUsuario: 1, // Debe coincidir con un usuario de tipo Jugador
                nombre: 'Juan Pérez',
                categoria: '1ra',
                posicion: 'Drive',
                fotoPerfil: 'https://tse1.mm.bing.net/th/id/OIP.pXYvbkOBO4EfQ6j8UclXawHaE8?pid=Api',
                telefono: '12346',
                puntuacion: 5,
            },
            {
                idUsuario: 10,
                nombre: 'María Gómez',
                categoria: '4ta',
                posicion: 'Revés',
                fotoPerfil: 'https://tse1.mm.bing.net/th/id/OIP.pXYvbkOBO4EfQ6j8UclXawHaE8?pid=Api',
                telefono: '12346',
                puntuacion: 2,
                
            },
            {
                idUsuario: 11,
                nombre: 'Jose Martínez',
                categoria: 'Principiante',
                posicion: 'Indistinto',
                fotoPerfil: 'https://tse1.mm.bing.net/th/id/OIP.pXYvbkOBO4EfQ6j8UclXawHaE8?pid=Api',
                telefono: '12346',
                puntuacion: 1,
                
            },
        ];

        for (const jugadoresData of jugadores) {
            const exists = await repo.findOneBy({ idUsuario: jugadoresData.idUsuario });
            if (!exists) {
                const jugador = repo.create(jugadoresData);
                await repo.save(jugadores);
            }
        }

        console.log('✅ Seed de jugadores completado');
    }
}
