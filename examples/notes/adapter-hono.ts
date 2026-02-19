/**
 * examples/notes/adapter-hono.ts
 * 
 * Hono adapter for the Notes module (Cloudflare Workers / D1).
 * 
 * Rules enforced here:
 *   ✅ Only calls core.ts functions — no business logic.
 *   ✅ Instantiates DB per request via createDb().
 *   ✅ Maps core errors to HTTP status codes.
 */
import { Hono } from 'hono';
import { listNotes, createNote, deleteNote } from './core';

// Replace with your project's actual db factory
function createDb(d1: any) { return d1 as any; }

const notesRoute = new Hono<{ Bindings: { DB: any } }>();

/**
 * GET /notes?userId=<id>
 * Returns all notes for the given user, newest first.
 */
notesRoute.get('/', async (c) => {
    const userId = c.req.query('userId');
    if (!userId) return c.json({ error: 'userId is required' }, 400);

    const db = createDb(c.env.DB);
    const result = await listNotes({ db }, userId);
    return c.json({ notes: result });
});

/**
 * POST /notes
 * Body: { userId: string, title: string, content?: string }
 */
notesRoute.post('/', async (c) => {
    const body = await c.req.json<{ userId: string; title: string; content?: string }>();
    if (!body.userId || !body.title) {
        return c.json({ error: 'userId and title are required' }, 400);
    }

    const db = createDb(c.env.DB);
    const note = await createNote({ db }, body);
    return c.json({ note }, 201);
});

/**
 * DELETE /notes/:id?userId=<id>
 */
notesRoute.delete('/:id', async (c) => {
    const noteId = c.req.param('id');
    const userId = c.req.query('userId');
    if (!userId) return c.json({ error: 'userId is required' }, 400);

    try {
        const db = createDb(c.env.DB);
        const result = await deleteNote({ db }, noteId, userId);
        return c.json(result);
    } catch (err: any) {
        const status = err.message === 'Unauthorized' ? 403 : 404;
        return c.json({ error: err.message }, status);
    }
});

export { notesRoute };
