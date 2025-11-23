<p align="center">
  <a href="http://nestjs.com/" target="blank"><img src="https://nestjs.com/img/logo-small.svg" width="120" alt="Nest Logo" /></a>
</p>

[circleci-image]: https://img.shields.io/circleci/build/github/nestjs/nest/master?token=abc123def456
[circleci-url]: https://circleci.com/gh/nestjs/nest

  <p align="center">A progressive <a href="http://nodejs.org" target="_blank">Node.js</a> framework for building efficient and scalable server-side applications.</p>
    <p align="center">
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/v/@nestjs/core.svg" alt="NPM Version" /></a>
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/l/@nestjs/core.svg" alt="Package License" /></a>
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/dm/@nestjs/common.svg" alt="NPM Downloads" /></a>
<a href="https://circleci.com/gh/nestjs/nest" target="_blank"><img src="https://img.shields.io/circleci/build/github/nestjs/nest/master" alt="CircleCI" /></a>
<a href="https://discord.gg/G7Qnnhy" target="_blank"><img src="https://img.shields.io/badge/discord-online-brightgreen.svg" alt="Discord"/></a>
<a href="https://opencollective.com/nest#backer" target="_blank"><img src="https://opencollective.com/nest/backers/badge.svg" alt="Backers on Open Collective" /></a>
<a href="https://opencollective.com/nest#sponsor" target="_blank"><img src="https://opencollective.com/nest/sponsors/badge.svg" alt="Sponsors on Open Collective" /></a>
  <a href="https://paypal.me/kamilmysliwiec" target="_blank"><img src="https://img.shields.io/badge/Donate-PayPal-ff3f59.svg" alt="Donate us"/></a>
    <a href="https://opencollective.com/nest#sponsor"  target="_blank"><img src="https://img.shields.io/badge/Support%20us-Open%20Collective-41B883.svg" alt="Support us"></a>
  <a href="https://twitter.com/nestframework" target="_blank"><img src="https://img.shields.io/twitter/follow/nestframework.svg?style=social&label=Follow" alt="Follow us on Twitter"></a>
</p>
  <!--[![Backers on Open Collective](https://opencollective.com/nest/backers/badge.svg)](https://opencollective.com/nest#backer)
  [![Sponsors on Open Collective](https://opencollective.com/nest/sponsors/badge.svg)](https://opencollective.com/nest#sponsor)-->

## Description

[Nest](https://github.com/nestjs/nest) framework TypeScript starter repository.

**Task Flow API (Backend)**

Backend para la prueba técnica "Task Flow" — API REST construida con NestJS + Mongoose (MongoDB) que implementa autenticación JWT y CRUD de tareas.

Contenido de este README:
- Requisitos
- Variables de entorno
- Instalación y ejecución (local y con Docker)
- Comandos útiles
- Endpoints principales
- Ejemplos rápidos (registro/login)
- Ejecutar tests E2E
- Solución de problemas comunes

----------------------------------------

Requisitos
-- Node.js 18+ (recomendado)
-- pnpm (gestor de paquetes usado en este repo)
-- Docker (opcional, para levantar MongoDB y la API en contenedores)


Variables de entorno
Copiar ` .env.example ` a ` .env ` y configurar los valores. Variables importantes:

- `PORT` (por defecto 3000)
- `BASE_URL` (p. ej. `http://localhost:3000`)
- `DATABASE_URL` (cadena de conexión MongoDB — requerida)
- `JWT_SECRET` (secreto para firmar los tokens JWT — requerida)

Ejemplo mínimo (.env):

```
PORT=3000
BASE_URL=http://localhost:3000
DATABASE_URL=mongodb://root:password_ejemplo@localhost:27017/task-manager?authSource=admin
JWT_SECRET=ClaveSecretaDeEjemplo
```

Nota: hay un fichero ` .env.example ` en la raíz con valores de ejemplo para desarrollo.


Instalación (local)
1. Clona el repositorio (ya está en tu carpeta si trabajas aquí):

```powershell
cd C:\ruta\a\task-flow-app-back
```

2. Copiar ejemplo de .env y ajustar si es necesario:

```powershell
copy .env.example .env
```

3. Instalar dependencias (pnpm):

```powershell
pnpm install
```


Ejecución en desarrollo (con MongoDB local o remoto)

Si ya tienes MongoDB corriendo y `DATABASE_URL` apunta a él:

```powershell
pnpm run start:dev
```

La API quedará disponible en `http://localhost:3000`.


Ejecución con Docker (recomendado para desarrollo aislado)

1. Asegúrate de tener `docker` y `docker-compose` instalados.
2. Copia `.env.example` a `.env` y ajusta las credenciales si quieres.

3. Levanta los servicios (MongoDB + API):

```powershell
copy .env.example .env
docker compose up -d --build
```

Este proyecto incluye `docker-compose.yml` que define un servicio `mongo-db` y `api`. El servicio `api` usa el `Dockerfile` incluido y expondrá el puerto `3000`.

Comandos útiles
- Build de producción:
  - `pnpm run build`
- Ejecutar en producción (desde `dist`):
  - `pnpm run start:prod`
- Lint y formato:
  - `pnpm run lint`
  - `pnpm run format`
- Tests:
  - `pnpm run test` (unitarios)
  - `pnpm run test:e2e` (E2E)


Documentación API (Swagger)
Al arrancar la aplicación, la documentación Swagger está disponible en:

```
http://localhost:3000/docs
```

Endpoints principales

Autenticación
- `POST /auth/register` — Registrar usuario (body: `email`, `password`, `name`)
- `POST /auth/login` — Login (body: `email`, `password`)
- `GET /auth/profile` — Perfil del usuario (protegido)

Tareas (requieren header `Authorization: Bearer <token>`)
- `GET /tasks` — Obtener tareas del usuario (admite query `status`, `limit`, `offset`)
- `POST /tasks` — Crear tarea (`title`, `description?`, `status?`, `priority?`, `dueDate?`)
- `GET /tasks/:id` — Obtener tarea por id
- `PATCH /tasks/:id` — Actualizar tarea
- `DELETE /tasks/:id` — Eliminar tarea


Ejemplos rápidos (curl)

1) Registro:

```bash
curl -X POST http://localhost:3000/auth/register \
  -H "Content-Type: application/json" \
  -d '{"email":"dev@example.com","password":"Password123","name":"Dev"}'
```

Respuesta esperada: `{ user: { email, name }, token }`.

2) Login:

```bash
curl -X POST http://localhost:3000/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"dev@example.com","password":"Password123"}'
```

Respuesta: `{ user: { email, name }, token }`. Usa el `token` en `Authorization: Bearer <token>` para las rutas protegidas.


Ejecutar tests E2E

Los tests E2E requieren una instancia de MongoDB disponible. Recomendación rápida:

```powershell
docker compose up -d mongo-db
pnpm run test:e2e
```

O si usas `docker compose up -d --build` (levanta mongo + api) y luego en otro terminal ejecutas los tests.


Solución de problemas comunes
- `Config validation error: ...` — Faltan variables de entorno obligatorias (p. ej. `DATABASE_URL`, `JWT_SECRET`). Copia `.env.example` y edítalo.
- `ECONNREFUSED` al conectar a Mongo — Verifica que `DATABASE_URL` apunta a un Mongo activo; si usas Docker, revisa `docker compose ps`.
- Errores en el build de Docker — Asegúrate de que `pnpm` está disponible en la imagen (el `Dockerfile` ya instala `pnpm`).


Notas técnicas y buenas prácticas
- Hashing: este proyecto usa `bcrypt` para almacenar contraseñas.
- Validación: `class-validator` y `ValidationPipe` global están activados.
- Auth: JWT con expiración configurada en el módulo `Auth`.
