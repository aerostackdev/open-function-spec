/**
 * examples/notes/adapter-express.ts
 * 
 * Express adapter for the Notes module (Node.js).
 * 
 * Demonstrates that core.ts is unchanged — only this file differs.
 * Mount this router in your Express app:
 *   import { notesRouter } from './modules/notes/adapter-express';
 *   app.use('/notes', notesRouter(db));
 */
import { Router } from 'express';
import { listNotes, createNote, deleteNote } from './core';

export function notesRouter(db: any) {
    const router = Router();

    // GET /notes?userId=<id>
    router.get('/', async (req, res) => {
        const userId = req.query.userId as string;
        if (!userId) return res.status(400).json({ error: 'userId is required' });

        const result = await listNotes({ db }, userId);
        res.json({ notes: result });
    });

    // POST /notes
    router.post('/', async (req, res) => {
        const { userId, title, content } = req.body;
        if (!userId || !title) return res.status(400).json({ error: 'userId and title are required' });

        const note = await createNote({ db }, { userId, title, content });
        res.status(201).json({ note });
    });

    // DELETE /notes/:id?userId=<id>
    router.delete('/:id', async (req, res) => {
        const noteId = req.params.id;
        const userId = req.query.userId as string;
        if (!userId) return res.status(400).json({ error: 'userId is required' });

        try {
            const result = await deleteNote({ db }, noteId, userId);
            res.json(result);
        } catch (err: any) {
            const status = err.message === 'Unauthorized' ? 403 : 404;
            res.status(status).json({ error: err.message });
        }
    });

    return router;
}
