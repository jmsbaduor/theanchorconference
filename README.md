# The Anchor Conference

Marketing site for the Anchor Conference — Grace Centre Church, Accra, Ghana.

Built with [Astro](https://astro.build) and Tailwind v4, converted from a
Webflow export. Static output, zero client-side JavaScript.

## Getting started

Node 24 is pinned via `mise.toml` (or `.nvmrc`). With [mise](https://mise.jdx.dev):

```bash
mise install && pnpm install && pnpm dev
```

The dev server runs at `localhost:4321`.

## Commands

| Command          | Action                                 |
| :--------------- | :------------------------------------- |
| `pnpm install`   | Install dependencies                   |
| `pnpm dev`       | Dev server at `localhost:4321`         |
| `pnpm build`     | Production build to `./dist/`          |
| `pnpm preview`   | Preview the build locally              |
| `pnpm astro ...` | Astro CLI (`astro add`, `astro check`) |

## Layout

```text
├── reference/          Original Webflow export — visual source of truth
├── public/             Favicons and OG image only
└── src/
    ├── assets/         Images, optimized through astro:assets
    ├── components/     Page sections
    ├── layouts/        Layout.astro — head, SEO, fonts
    ├── pages/          Routes
    └── styles/         global.css — Tailwind @theme design tokens
```

## Notes

- Design tokens live in `src/styles/global.css`, lifted from the Webflow CSS.
  Use them rather than hardcoding values.
- `reference/` is the untouched export. Diff against it when porting sections.
- Ticketing is an external link to Paystack; there are no forms in this site.

See [AGENTS.md](AGENTS.md) for conversion conventions.
