// src/config/typeorm.config.ts
import { TypeOrmModuleOptions } from '@nestjs/typeorm';
import * as dotenv from 'dotenv';

dotenv.config();

const typeOrmConfig: TypeOrmModuleOptions = {
  type: 'mysql',
  host: process.env.DB_HOST,
  port: +(process.env.DB_PORT || '3306'),
  username: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,

  // Detecta entities automáticamente desde los módulos
  autoLoadEntities: true,

  // Incluye todas las entities de la carpeta
  entities: [__dirname + '/../**/*.entity{.ts,.js}'],

  // En desarrollo podés dejarlo en true para crear las tablas automáticamente
  // En producción SIEMPRE en false y usá migraciones
  synchronize: process.env.NODE_ENV !== 'production',

  retryAttempts: 10,
  retryDelay: 3000,
  logging: true, // útil para ver los queries que ejecuta
};

export default typeOrmConfig;
