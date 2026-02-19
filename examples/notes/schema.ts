/**
 * examples/notes/schema.ts
 * 
 * OFS-Compliant schema for a "Notes" feature module.
 * Rules:
 *   - Drizzle ORM only. No raw SQL.
 *   - No logic. No imports from core.ts or adapter.ts.
 *   - Tables discovered via `drizzle.config.ts` glob pattern.
 */
import { text, integer, sqliteTable, index } from 'drizzle-orm/sqlite-core';

export const notes = sqliteTable('notes', {
    id: text('id').primaryKey(),
    userId: text('user_id').notNull(),
    title: text('title').notNull(),
    content: text('content').notNull().default(''),
    slug: text('slug').notNull(),
    published: integer('published', { mode: 'boolean' }).default(false),
    createdAt: integer('created_at').notNull(),
    updatedAt: integer('updated_at').notNull(),
}, (t) => ({
    userIdx: index('idx_notes_user').on(t.userId),
    slugIdx: index('idx_notes_slug').on(t.slug),
}));

export type Note = typeof notes.$inferSelect;
export type NewNote = typeof notes.$inferInsert;
