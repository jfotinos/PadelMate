# XAcademy - PadelMate
**PadelMate** es una aplicación web diseñada para facilitar la **reserva de canchas de pádel** y la **gestión de clubes, jugadores y turnos** en un entorno digital moderno.  

## Objetivo

Ofrecer una plataforma centralizada para gestionar:
- 🧍‍♂️ Jugadores: registro, login, reservas.
- 🏠 Clubes: administración de canchas y horarios.

El MVP prioriza la usabilidad, la seguridad y un diseño oscuro con acentos verdes, que reflejan una estética deportiva moderna.

---

## Pasos para correr

1. Instalar Docker Desktop: Si no lo tienen, es el primer paso.
2. Clonar tu repositorio: 
   
   ```bash
   git clone <URL_DE_TU_REPOSITORIO>
   ```
3. Navegar a la carpeta del proyecto:
    ```bash
    cd xacademy-padel
   ```
4. Copiar las variable de entorno del archivo de ejemplo al de ambiente
    ```bash
    cp .env.sample .env
   ```
5. Levantar todo con: 
   ```bash
    docker compose up
   ```

## Alternativa
Aca las instruciones para correr cada servicio por separado

### Reiniciar los datos

``` bash
docker compose down -v # Esto detiene los contenedores y elimina los volúmenes (incluido db_data)
docker compose up -d   # Esto vuelve a crear todo desde cero, ejecutando init.sql
```

### Inicializar API

```bash
$ npm install
```

### Compilar y correr el BackEnd

```bash
# development
$ npm run start

# watch mode
$ npm run start:dev

# production mode
$ npm run start:prod
```
