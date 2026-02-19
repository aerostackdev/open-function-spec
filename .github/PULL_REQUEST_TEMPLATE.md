## PR Type
- [ ] New example function
- [ ] Fix existing example
- [ ] Spec change / clarification
- [ ] Documentation improvement

## Checklist

**For new example functions:**
- [ ] Module in `examples/<slug>/`
- [ ] `schema.ts` uses Drizzle ORM only — no raw SQL
- [ ] `core.ts` has no framework imports (`hono`, `express`, etc.)
- [ ] `core.ts` has no `process.env` — uses `ctx.env` only
- [ ] `core.ts` throws `Error`, not HTTP responses
- [ ] `adapter-hono.ts` provided
- [ ] `README.md` lists endpoints, env vars, and tables
- [ ] TypeScript passes: `npx tsc --noEmit`

**For spec changes:**
- [ ] Issue linked above
- [ ] Migration path described in PR description

## Description
<!-- What does this PR add or fix? Why is it useful? -->

## Testing
<!-- How did you verify this works? Include runtime tested (Workers / Node.js / Bun) -->
