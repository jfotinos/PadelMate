import { DataSource } from 'typeorm';
import { Ciudad } from '../../ciudad/entity/ciudad.entity';

export class CiudadSeed {
    static async run(dataSource: DataSource) {
        const repo = dataSource.getRepository(Ciudad);

        const ciudades = [
            {
                idCiudad: 1,
                nombre: 'Buenos Aires',
                provincia: 'Buenos Aires',
                activo: true,
            },
            {
                idCiudad: 2,
                nombre: 'Córdoba',
                provincia: 'Córdoba',
                activo: true,
            },
            {
                idCiudad: 3,
                nombre: 'Rosario',
                provincia: 'Santa Fe',
                activo: true,
            },
            {
                idCiudad: 4,
                nombre: 'Mendoza',
                provincia: 'Mendoza',
                activo: true,
            },
            {
                idCiudad: 5,
                nombre: 'Concordia',
                provincia: 'Entre Ríos',
                activo: true,
            },
            {
                idCiudad: 6,
                nombre: 'Posadas',
                provincia: 'Misiones',
                activo: true,
            },
            {
                idCiudad: 7,
                nombre: 'Paraná',
                provincia: 'Entre Ríos',
                activo: true,
            },
        ];

        console.log('🌱 Seeding ciudades...');

        for (const ciudadData of ciudades) {
            const exists = await repo.findOne({ where: { nombre: ciudadData.nombre } });
            if (!exists) {
                const ciudad = repo.create(ciudadData);
                await repo.save(ciudad);
            }
        }

        console.log('✅ Seed de ciudades completado');
    }
}
