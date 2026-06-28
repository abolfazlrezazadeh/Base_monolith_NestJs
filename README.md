# monolith Base NstJs/Prisma/JWT API

NestJS 11 + Prisma + MongoDB backend — JWT authentication with dual-token (access + refresh) system, user profile management, and avatar uploads.

## Prerequisites

- **Node.js** >= 18
- **MongoDB** with **replica set** enabled (required by Prisma)

## Setup

```bash
npm install
npx prisma generate
```

Copy `.env` and configure:

| Variable | Default | Description |
|---|---|---|
| `DATABASE_URL` | `mongodb://127.0.0.1:27017/dezhban?replicaSet=rs0` | MongoDB connection string |
| `JWT_SECRET` | `super-secret-key-change-in-production` | Signing key for tokens |
| `PORT` | `3000` | Server port |

## Development

```bash
npm run start:dev      # watch mode
npm run build          # compile to dist/
npm run format         # Prettier
npm run lint           # ESLint + fix
```

## API

All endpoints are prefixed with `/api`.

| Method | Path | Auth | Description |
|---|---|---|---|
| `GET` | `/` | Public | Health check |
| `POST` | `/auth/signup` | Public | Register with email + password |
| `POST` | `/auth/signin` | Public | Login, returns access + refresh tokens |
| `POST` | `/auth/refresh` | Public | Exchange refresh token for a new pair |
| `POST` | `/auth/logout` | JWT | Invalidate refresh token |
| `GET` | `/user/profile` | JWT | Get own profile |
| `PATCH` | `/user/profile` | JWT | Update username / job position |
| `POST` | `/user/avatar` | JWT | Upload avatar (JPEG/PNG/GIF/WebP, max 5 MB) |

## Testing

```bash
npm run test           # unit tests
npm run test:e2e       # end-to-end tests
```

## Architecture

- **ESM** — all relative imports use `.js` extensions
- **Global JWT guard** — `@Public()` decorator bypasses auth
- **Response envelope** — `{ success, data, timestamp }` on success, `{ success, statusCode, message, timestamp, path }` on error
- **PrismaService** — wraps `PrismaClient` as `this.prisma.client`; `PrismaModule` is `@Global()`
- **Refresh token rotation** — SHA-256 hash stored on User model; old tokens are invalidated on refresh and logout
- **Avatar uploads** — multer disk storage to `uploads/avatars/` with UUID filenames

## Project structure

```
src/
├── main.ts                          # Entry point
├── app.module.ts                    # Root module
├── auth/                            # Auth module (signup, signin, refresh, logout)
├── user/                            # User module (profile CRUD, avatar)
├── prisma/                          # Prisma service + module
└── common/                          # Guards, strategies, interceptors, filters, decorators
```

## Data model

Single `User` model in `prisma/schema.prisma` — MongoDB (no migrations). Fields: `id`, `email` (unique), `password`, `username`, `jobPosition`, `avatarUrl`, `refreshToken`, `createdAt`, `updatedAt`.

## Postman

A Postman collection is available at `postman/dezhban-api.postman_collection.json`.
