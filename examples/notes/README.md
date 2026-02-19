# Notes Module

An OFS-compliant notes feature. Demonstrates the full three-layer architecture.

## Install

```bash
npx aerostack add notes
```

## API Endpoints

| Method | Path | Description |
|---|---|---|
| `GET` | `/notes?userId=<id>` | List all notes for a user |
| `POST` | `/notes` | Create a note |
| `DELETE` | `/notes/:id?userId=<id>` | Delete a note |

## Database Tables

| Table | Columns |
|---|---|
| `notes` | `id`, `user_id`, `title`, `content`, `slug`, `published`, `created_at`, `updated_at` |

## Environment Variables

None required.

## Usage

### Cloudflare Workers (Hono)

```typescript
import { notesRoute } from './modules/notes/adapter-hono';
app.route('/notes', notesRoute);
```

### Node.js (Express)

```typescript
import { notesRouter } from './modules/notes/adapter-express';
import { drizzle } from 'drizzle-orm/node-postgres';
const db = drizzle(pgClient);
app.use('/notes', notesRouter(db));
```

## Files

| File | Layer | Description |
|---|---|---|
| `schema.ts` | Data | Drizzle table definition |
| `core.ts` | Logic | CRUD functions, framework-free |
| `adapter-hono.ts` | Platform | Hono router for Cloudflare Workers |
| `adapter-express.ts` | Platform | Express router for Node.js |
