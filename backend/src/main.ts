import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { DataSource } from 'typeorm';
import * as cookieParser from 'cookie-parser';
import { RunSeedsService } from './modules/seed/run-seeds.service';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.use(cookieParser());
  app.enableCors({
    origin: 'http://localhost:4200', // o '*', si es temporal
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE',
    credentials: true,
  });

  app.setGlobalPrefix('api');

  // Listar entities cargadas por TypeORM
  const dataSource = app.get(DataSource);
  const metas = dataSource.entityMetadatas.map(m => ({
    name: m.name,
    table: m.tableName,
    columns: m.columns.length,
    relations: m.relations.length,
  }));
  console.table(metas);

  if (process.env.NODE_ENV === 'production') {
    console.log('⚠️ Modo producción: No se ejecutarán los seeds')
  }
  else {
    console.log('⚠️ Modo desarrollo: Se ejecutarán los seeds');
    const seedService = app.get(RunSeedsService);
    await seedService.run(); // ejecuta los seeds

  }

  await app.listen(process.env.PORT ?? 3000, '0.0.0.0');
}
void bootstrap();
