// src/modules/usuario/seed/usuario.seed.ts
import { DataSource } from 'typeorm';
import { Usuario, UserRole } from '../../usuario/entity/usuario.entity';

export class UsuarioSeed {
    static async run(dataSource: DataSource) {
        const repo = dataSource.getRepository(Usuario);

        const usuarios = [
            {
                id: 1,
                nombre: 'jugador1',
                email: 'jugador1@email.com',
                password: '$2b$10$7ho5wWS9BvNWmDkxcuoaHOu3SKwcv2CsATek3fZdh5Ec8bsdOsMPq', //123456
                refreshToken: '$2b$10$sX150A14rn2wySGoFpWWC.rozVBiQkfy9Tdx2eyO4oWGU/e/sglrm',
                rol: UserRole.JUGADOR,
                createdAt: new Date('2025-10-05T18:46:33.742Z'),
                updatedAt: new Date('2025-10-05T19:56:03.481Z'),
            },
            {
                id: 2,
                nombre: 'club1',
                email: 'club1@email.com',
                password: '$2b$10$7ho5wWS9BvNWmDkxcuoaHOu3SKwcv2CsATek3fZdh5Ec8bsdOsMPq',
                refreshToken: null,
                rol: UserRole.CLUB,
                createdAt: new Date(),
                updatedAt: new Date(),
            },
            {
                id: 3,
                nombre: 'club2',
                email: 'club2@email.com',
                password: '$2b$10$7ho5wWS9BvNWmDkxcuoaHOu3SKwcv2CsATek3fZdh5Ec8bsdOsMPq',
                refreshToken: null,
                rol: UserRole.CLUB,
                createdAt: new Date(),
                updatedAt: new Date(),
            },
            {
                id: 4,
                nombre: 'club3',
                email: 'club3@email.com',
                password: '$2b$10$7ho5wWS9BvNWmDkxcuoaHOu3SKwcv2CsATek3fZdh5Ec8bsdOsMPq',
                refreshToken: null,
                rol: UserRole.CLUB,
                createdAt: new Date(),
                updatedAt: new Date(),
            },
            {
                id: 5,
                nombre: 'club4',
                email: 'club4@email.com',
                password: '$2b$10$7ho5wWS9BvNWmDkxcuoaHOu3SKwcv2CsATek3fZdh5Ec8bsdOsMPq',
                refreshToken: null,
                rol: UserRole.CLUB,
                createdAt: new Date(),
                updatedAt: new Date(),
            },
            {
                id: 6,
                nombre: 'club5',
                email: 'club5@email.com',
                password: '$2b$10$7ho5wWS9BvNWmDkxcuoaHOu3SKwcv2CsATek3fZdh5Ec8bsdOsMPq',
                refreshToken: null,
                rol: UserRole.CLUB,
                createdAt: new Date(),
                updatedAt: new Date(),
            },
            {
                id: 7,
                nombre: 'club6',
                email: 'club6@email.com',
                password: '$2b$10$7ho5wWS9BvNWmDkxcuoaHOu3SKwcv2CsATek3fZdh5Ec8bsdOsMPq',
                refreshToken: null,
                rol: UserRole.CLUB,
                createdAt: new Date(),
                updatedAt: new Date(),
            },
            {
                id: 8,
                nombre: 'club7',
                email: 'club7@email.com',
                password: '$2b$10$7ho5wWS9BvNWmDkxcuoaHOu3SKwcv2CsATek3fZdh5Ec8bsdOsMPq',
                refreshToken: null,
                rol: UserRole.CLUB,
                createdAt: new Date(),
                updatedAt: new Date(),
            },
            {
                id: 9,
                nombre: 'admin',
                email: 'admin@email.com',
                password: '$2b$10$7ho5wWS9BvNWmDkxcuoaHOu3SKwcv2CsATek3fZdh5Ec8bsdOsMPq',
                refreshToken: null,
                rol: UserRole.ADMIN,
                createdAt: new Date(),
                updatedAt: new Date(),
            },
            {
                id: 10,
                nombre: 'jugador10',
                email: 'jugador10@email.com',
                password: '$2b$10$7ho5wWS9BvNWmDkxcuoaHOu3SKwcv2CsATek3fZdh5Ec8bsdOsMPq', //123456
                refreshToken: '$2b$10$sX150A14rn2wySGoFpWWC.rozVBiQkfy9Tdx2eyO4oWGU/e/sglrm',
                rol: UserRole.JUGADOR,
                createdAt: new Date('2025-10-05T18:46:33.742Z'),
                updatedAt: new Date('2025-10-05T19:56:03.481Z'),
            },
            {
                id: 11,
                nombre: 'jugador11',
                email: 'jugador11@email.com',
                password: '$2b$10$7ho5wWS9BvNWmDkxcuoaHOu3SKwcv2CsATek3fZdh5Ec8bsdOsMPq', //123456
                refreshToken: '$2b$10$sX150A14rn2wySGoFpWWC.rozVBiQkfy9Tdx2eyO4oWGU/e/sglrm',
                rol: UserRole.JUGADOR,
                createdAt: new Date('2025-10-05T18:46:33.742Z'),
                updatedAt: new Date('2025-10-05T19:56:03.481Z'),
            },
        ];

        console.log("Seeding usuarios...");
        for (const userData of usuarios) {
            const exists = await repo.findOne({ where: { email: userData.email } });
            if (!exists) {
                const user = repo.create(userData);
                await repo.save(user);
            }
        }

        console.log('✅ Seed de usuarios completado');
    }
}
