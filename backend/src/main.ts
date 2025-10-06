import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { DataSource } from 'typeorm';
import * as cookieParser from 'cookie-parser';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.use(cookieParser());
  app.enableCors({
    origin: 'http://localhost:4200', // o '*', si es temporal
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE',
    credentials: true,
  });


  // Listar entities cargadas por TypeORM
  const dataSource = app.get(DataSource);
  const metas = dataSource.entityMetadatas.map(m => ({
    name: m.name,
    table: m.tableName,
    columns: m.columns.length,
    relations: m.relations.length,
  }));
  console.table(metas);

  await app.listen(process.env.PORT ?? 3000, '0.0.0.0');
}
void bootstrap();
