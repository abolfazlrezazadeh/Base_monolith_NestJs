# backend — NestJS + Prisma + MongoDB

## Commands (run from `backend/`)

| Command | What |
|---|---|
| `npm run start:dev` | Dev server with watch |
| `npm run build` | Compile to `dist/` |
| `npm run test` | Unit tests (`*.spec.ts` in `src/`) |
| `npm run test:e2e` | E2E tests (`*.e2e-spec.ts` in `test/`) |
| `npm run lint` | ESLint + fix |
| `npm run format` | Prettier (singleQuote, trailingComma: all) |
| `npx prisma generate` | Regenerate Prisma client to `generated/prisma/` |

## Architecture

- **Entry**: `src/main.ts` — NestJS 11 on Express, global prefix `/api`, CORS enabled, port from `PORT` env (default 3000)
- **Globals**: JWT guard (`@Public()` to bypass), ValidationPipe (whitelist/forbidNonWhitelisted/transform), exception filter, logging + transform interceptors
- **Response envelope**: success `{ success: true, data, timestamp }`, error `{ success: false, statusCode, message: [...], timestamp, path }`
- **Prisma**: `PrismaService` wraps generated client as `this.prisma.client` — always use `.client` to access models
- **Auth**: JWT access (15m) + refresh (7d) tokens, bcryptjs (12 rounds), refresh hash stored on User model
- **Static files**: `uploads/` served at `/uploads/`
- **File uploads**: Multer + disk storage to `uploads/avatars/`

## Data model

Single `User` model in `prisma/schema.prisma` — MongoDB (no migrations).

## Key env vars

```
DATABASE_URL=mongodb://localhost:27017/dezhban
JWT_SECRET=...
PORT=3000
```

## Generated code

`generated/prisma/` is gitignored — run `npx prisma generate` after pulling or changing schema.

## Testing

- Unit: Jest, root `src/`, match `**/*.spec.ts`
- E2E: `test/jest-e2e.json`, root `test/`, match `*.e2e-spec.ts`
- Uses `@nestjs/testing` `Test.createTestingModule`
