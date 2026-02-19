/**
 * examples/notes/core.ts
 * 
 * OFS-Compliant business logic for the Notes module.
 * 
 * Rules enforced here:
 *   ✅ No Hono, no Request, no Response.
 *   ✅ All env access via ctx.env — never process.env.
 *   ✅ Throws Error instances (not HTTP responses).
 *   ✅ Returns plain data objects.
 *   ✅ Works on Cloudflare Workers AND Node.js without modification.
 */
import { eq, desc } from 'drizzle-orm';
import { notes } from './schema';

// Type alias — replace with your project's createDb return type
type DrizzleDB = any;

interface CoreContext {
    db: DrizzleDB;
    env?: Record<string, string>;
}

export interface CreateNoteInput {
    userId: string;
    title: string;
    content?: string;
}

/**
 * List all notes for a given user, ordered newest-first.
 */
export async function listNotes(ctx: CoreContext, userId: string) {
    return ctx.db
        .select()
        .from(notes)
        .where(eq(notes.userId, userId))
        .orderBy(desc(notes.createdAt));
}

/**
 * Create a new note and return the persisted record.
 */
export async function createNote(ctx: CoreContext, input: CreateNoteInput) {
    const id = crypto.randomUUID();
    const now = Date.now();
    const slug = `${input.title.toLowerCase().replace(/\s+/g, '-')}-${id.slice(0, 8)}`;

    const [note] = await ctx.db
        .insert(notes)
        .values({
            id,
            userId: input.userId,
            title: input.title,
            content: input.content ?? '',
            slug,
            createdAt: now,
            updatedAt: now,
        })
        .returning();

    return note;
}

/**
 * Delete a note. Throws if not found or user does not own it.
 */
export async function deleteNote(ctx: CoreContext, noteId: string, userId: string) {
    const existing = await ctx.db
        .select()
        .from(notes)
        .where(eq(notes.id, noteId))
        .get();

    if (!existing) throw new Error('Note not found');
    if (existing.userId !== userId) throw new Error('Unauthorized');

    await ctx.db.delete(notes).where(eq(notes.id, noteId));
    return { deleted: true };
}
