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
                password: '$2b$10$OytajN5cZ6Hr5erad4p7vOILYrbIh4Aah1.YcGprfxNI.pYn1oNsS',
                refreshToken: '$2b$10$sX150A14rn2wySGoFpWWC.rozVBiQkfy9Tdx2eyO4oWGU/e/sglrm',
                rol: UserRole.JUGADOR,
                createdAt: new Date('2025-10-05T18:46:33.742Z'),
                updatedAt: new Date('2025-10-05T19:56:03.481Z'),
            },
            {
                id: 2,
                nombre: 'club1',
                email: 'club1@email.com',
                password: '$2b$10$lVR.f8l73wsdFSxt5V1vKekdqaAN1V8pkhmyHVI.cYiFRMhYbklCK',
                refreshToken: '$2b$10$lGQ0YOkwm14ydS2ETdP2lukST69perPpIYpjF.bl/cyDLwOASMrY2',
                rol: UserRole.CLUB,
                createdAt: new Date('2025-10-05T20:17:25.668Z'),
                updatedAt: new Date('2025-10-05T21:39:51.000Z'),
            },
            {
                id: 3,
                nombre: 'admin',
                email: 'admin@email.com',
                password: '$2b$10$snM/5v9..x1MN8XZrdk0puzRYB.t1Z.uYC1zF6J0OV7i7XjWXGIOm',
                refreshToken: null,
                rol: UserRole.ADMIN,
                createdAt: new Date('2025-10-05T20:18:11.694Z'),
                updatedAt: new Date('2025-10-05T20:18:11.694Z'),
            },
        ];
        console.log("seeding users...");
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
