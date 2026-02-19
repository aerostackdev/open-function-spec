/**
 * examples/utility/slugify.ts
 * 
 * OFS-Utility: A stateless text utility with no database or HTTP dependency.
 * 
 * Type: OFS-Utility (no schema.ts or adapter.ts needed)
 * Install: npx aerostack add slugify
 */

/**
 * Convert a string to a URL-safe slug.
 * 
 * @param input - The string to slugify (e.g. "Hello World!")
 * @returns A lowercase, hyphenated slug (e.g. "hello-world")
 * 
 * @example
 * slugify("Hello World!")  // → "hello-world"
 * slugify("  My  Post  ") // → "my-post"
 * slugify("Ünïcödé")      // → "unicode"
 */
export function slugify(input: string): string {
    return input
        .trim()
        .toLowerCase()
        .normalize('NFD')                          // decompose accented chars
        .replace(/[\u0300-\u036f]/g, '')           // remove diacritics
        .replace(/[^a-z0-9\s-]/g, '')             // strip special chars
        .replace(/\s+/g, '-')                      // spaces → hyphens
        .replace(/-+/g, '-')                       // collapse duplicate hyphens
        .replace(/^-|-$/g, '');                    // trim leading/trailing hyphens
}

/**
 * Generate a unique slug by appending a short random suffix.
 * 
 * @param input - The base string
 * @param length - Length of the random suffix (default: 8)
 * @returns A unique slug: "hello-world-a1b2c3d4"
 */
export function uniqueSlug(input: string, length = 8): string {
    const base = slugify(input);
    const suffix = crypto.randomUUID().replace(/-/g, '').slice(0, length);
    return `${base}-${suffix}`;
}
