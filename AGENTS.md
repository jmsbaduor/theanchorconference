# The Anchor Conference

Marketing site for the Anchor Conference (Grace Centre Church, Accra, Ghana).
Being converted from a Webflow HTML export into Astro + Tailwind v4.

## Stack

- **Astro 7** — static output, zero JS shipped by default. Keep it that way.
- **Tailwind v4** — configured via `@theme` in `src/styles/global.css`, not a JS config file.
- **Node 24** — pinned in `mise.toml` / `.nvmrc`. Astro requires >= 22.12.
- **pnpm 11** — build-script allowlist lives in `pnpm-workspace.yaml` (`allowBuilds`).

## The conversion

`reference/` holds the untouched Webflow export. It is the source of truth for
visual fidelity — diff against `reference/index.html` when porting a section.

Design tokens in `src/styles/global.css` were lifted verbatim from
`reference/css/anchor-conf.css`. Use them; do not hardcode hex values or
one-off sizes.

What the export shipped, and what replaces it:

| Webflow | Replacement |
| --- | --- |
| jQuery + `anchor-conf.js` (195KB) | none |
| Lenis smooth scroll (CDN) | CSS `scroll-behavior`, or a small island if needed |
| 6 IX2 `opacity:0` scroll reveals | CSS scroll-driven animation |
| WebFont.js → fonts.googleapis.com | Astro `fonts` config, self-hosted + preloaded |

The site is one page with anchor navigation (`#about`, `#schedule`,
`#speakers`, `#venue`, `#contact`). There are no forms and no CMS — ticketing
is an external link to `paystack.com/pay/anchor-conf`.

## Rules

- Zero client JS unless a feature genuinely needs it. If you add an island,
  say why in the PR.
- Images go through `astro:assets` (`src/assets/`), not raw `<img>` from `public/`.
  Only favicons and the OG image belong in `public/`.
- Respect `prefers-reduced-motion` on anything that animates.
- Run `pnpm build` before committing — it typechecks and catches broken routes.

## Development

```
astro dev --background
```

Manage with `astro dev stop`, `astro dev status`, `astro dev logs`.

## Documentation

Astro 7 differs from older versions — check the docs before assuming an API.

- [Routing](https://docs.astro.build/en/guides/routing/)
- [Components](https://docs.astro.build/en/basics/astro-components/)
- [Content collections](https://docs.astro.build/en/guides/content-collections/)
- [Styling / Tailwind](https://docs.astro.build/en/guides/styling/)
- [Fonts](https://docs.astro.build/en/reference/font-provider-reference/)
- [Images](https://docs.astro.build/en/guides/images/)
