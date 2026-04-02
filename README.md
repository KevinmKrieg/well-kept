# Well Kept

Well Kept is a design-forward editorial website for curating useful, beautiful
objects across watches, coffee, fragrance, photography, ski gear, and clothing.
The product direction is closer to a premium magazine and archive than a generic
shopping site.

## Stack

- Next.js App Router
- TypeScript
- Tailwind CSS v4
- Sanity CMS scaffolding with local fallback content
- Vercel for deployment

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

## Sanity Setup

The app will render from local seed data until these variables are provided:

```bash
NEXT_PUBLIC_SANITY_PROJECT_ID=
NEXT_PUBLIC_SANITY_DATASET=production
NEXT_PUBLIC_SANITY_API_VERSION=2026-04-02
```

Sanity schema files live under `src/sanity/schemaTypes`, and the app-level fetch
layer in `src/lib/content.ts` will automatically prefer Sanity data when the
client is configured.

## Current Structure

- `/` homepage with category, item, collection, and journal sections
- `/category/[slug]` category landing pages
- `/item/[slug]` starter editorial item pages
- `/collections` grouped editorial recommendations
- `/journal` journal index
- `/about` brand and editorial-methodology page
- `src/lib/site-data.ts` starter content model and seeded archive data
- `src/lib/content.ts` content access layer with CMS fallback
- `src/sanity/schemaTypes` CMS schema scaffolding

## Next Steps

1. Add Sanity schemas for categories, items, journal entries, brands, and collections
2. Replace local seed data with CMS queries
3. Add OG image generation and SEO metadata per item and article
4. Add newsletter integration
5. Create a GitHub repo and connect Vercel for preview deployments
