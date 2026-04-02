# Well Kept

Well Kept is a design-forward editorial website for curating useful, beautiful
objects across watches, coffee, fragrance, photography, ski gear, and clothing.
The product direction is closer to a premium magazine and archive than a generic
shopping site.

## Stack

- Next.js App Router
- TypeScript
- Tailwind CSS v4
- Vercel for deployment
- Structured seed data today, ready for Sanity integration next

## Local Development

This machine is currently configured to use a local npm registry. If that
registry is unavailable, run installs with an explicit registry override:

```bash
npm_config_registry=https://registry.npmjs.org pnpm install
```

Then start the app:

```bash
pnpm dev
```

## Current Structure

- `/` homepage with category, item, collection, and journal sections
- `/category/[slug]` category landing pages
- `/item/[slug]` starter editorial item pages
- `/journal` journal index
- `src/lib/site-data.ts` starter content model and seeded archive data

## Next Steps

1. Add Sanity schemas for categories, items, journal entries, brands, and collections
2. Replace local seed data with CMS queries
3. Add OG image generation and SEO metadata per item and article
4. Add newsletter integration
5. Create a GitHub repo and connect Vercel for preview deployments
