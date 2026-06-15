# Landing-style Layout Primitives

Tracks the work that added reusable, Stripe-style layout components to the docs and
piloted them on three pages. This file is the pickup point for any future agent or
contributor extending the system or rolling it onto more pages.

Branch: `layout-primitives` (6 commits, not yet PR'd as of 2026-06-15).

## Goal

Move category/overview landing pages away from "wall of markdown" toward navigational,
landing-page-style layouts (hero, card grids, side-by-side columns), like Stripe's docs.
The trigger: markdown-only pages make overview pages hard to scan and consume.

Reference points used while scoping:
- Stripe Billing overview (hero + grouped 3-card grids + text/image block).
- The landing repo's BI Users Handbook (`landing/source/user-guides/bi-users/index.html.erb`)
  and its already-ported docs version (`src/components/BiUsersHandbook/`, mounted at
  `docs/docs/guides/end-users.mdx`).

## Decisions (resolved during scoping)

Decided via a design interview before building. The tree, with the choice made:

1. **Scope** → Target **category/overview landing pages** first (the `index.md` at the
   top of a sidebar section). Primitives are available everywhere, but deep how-to pages
   are not the focus.
2. **Authoring model** → **Hand-composed primitives**, not auto-generated grids. The
   point is editorial curation (featured entry points, grouping, real blurbs), which
   auto-generation from sidebar data can't produce. `CustomChartGallery` stays as the
   cheap auto-grid fallback.
3. **Primitive vocabulary** → Exactly **four**: `Hero`, `CardGrid`/`Card`, `Columns`.
   Section grouping uses plain markdown `##` headings (no component). Explicitly *not*
   building accordions/carousels/tabs (tabs already exist).
4. **"Replicate the handbook" means** → Match the **visual design language only**, with
   clean composable primitives. Do **not** reproduce the handbook's bespoke machinery
   (video teasers, step disclosures, lightbox, card/list toggle, scroll-spy TOC). The
   existing monolithic `BiUsersHandbook` component is left untouched.
5. **Styling / dark mode** → CSS modules + Infima tokens (`--ifm-*`) + brand vars
   (`--color-*`), mirroring `CustomChartCard`. **Dark mode supported in v1** — colors come
   from tokens, never hardcoded hex.
6. **Registration** → **Global** in `src/theme/MDXComponents.js` (no import needed),
   because friction kills adoption and these are meant to be reached for casually.
7. **Icons** → Optional `icon` prop accepting a URL string *or* JSX/SVG. **No icon font**
   bundled (the docs site deliberately ships none). Text-only by default.
8. **Pilot page** → `docs/embedded/index.md`.
9. **Content fate on pilots** → **Augment, don't replace.** Keep substantive prose,
   comparison tables, and tips; layer hero + curated card grids on top.

## What was built

### Components — `docusaurus/src/components/Layout/`
- `index.js` — `Hero`, `CardGrid`, `Card`, `Columns`. Card renders through
  `@docusaurus/Link` so internal `href`s are validated by `onBrokenLinks: 'throw'`.
- `styles.module.css` — token-based, light/dark aware.
- `README.md` — **canonical reference**: props, examples, when-to-use, gotchas. This is
  the single source of truth for authors.
- Registered globally in `src/theme/MDXComponents.js`.

### Pages converted (the worked examples)
- `docs/embedded/index.md` — pilot. Hero + "Get started" / "Go further" card grids on top
  of the existing comparison table + tip.
- `docs/docs/intro.md` — the docs home (`/docs/`). Hero, card grids for "Where to start" /
  "Stay in the loop", and a `Columns` block (text + data-stack diagram).
- `docs/docs/guides/end-users-v2.mdx` — a composable-primitives rebuild of the End Users
  Handbook (all 52 capabilities as cards). Lives **alongside** the original monolithic
  `end-users.mdx` for comparison; does not replace it.

### Author/agent guidance (so subsequent docs use the components correctly)
Layered to avoid drift across the repo's three guidance surfaces:
- **Source of truth:** `src/components/Layout/README.md` (colocated with code).
- **Discovery pointers:** one line each in `CLAUDE.md` and `AGENTS.md` ("Custom MDX
  Components" list) pointing to the README.
- **Skill:** a "Landing & overview pages" section + a Review Checklist item in the
  `doc-writer` skill (both `.claude/` and `.agents/` copies).

Deliberately skipped: a standalone skill (overlaps `doc-writer`, 4th surface to maintain)
and a published in-site component gallery (end users don't author MDX).

## Gotchas (learned the hard way — full list in the component README)

- Set `hide_title: true` in frontmatter when using `<Hero>`, or you get a double H1.
- **Hero subtitle is a tagline, not the intro paragraph.** Moving the opening paragraph
  into `subtitle` left the embedded page body starting mid-thought ("Under the hood, it
  works…" with no antecedent). Fixed in `07bf16bc`. Keep intro prose in the body.
- Group cards with real markdown `##`/`###` headings — only those feed the right-rail
  TOC. Card titles are `<h3>`s inside the component and don't appear there.
- Prefer internal site-relative `href`s (validated at build). External absolute URLs
  render as plain `target="_blank"` links and are not validated.
- Inside `<Columns>`, wrap each column in a `<div>` with blank lines so markdown parses.

## Open items / next steps

- **Open the PR** from `layout-primitives`.
- **Roll out** to more category landing pages (~20–30 `index.md`s).
- **Consistency call:** embedded cards use a "Full guide →" `cta`; the home cards omit it.
  Pick one convention when rolling out broadly.
- **Internal links on the v2 handbook:** its cards link to absolute `docs.holistics.io`
  URLs (faithful to `BiUsersHandbook/data.js`, not build-validated). Consider converting
  to internal relative links.
- **Fate of the two handbook versions:** decide whether `end-users-v2.mdx` replaces the
  monolithic `end-users.mdx`, stays as an alternative, or gets dropped.
- **Optional:** extend the `doc-reviewer` skill to auto-flag the gotchas (Hero without
  `hide_title`, external link where internal exists, card-soup on a deep page).

## Status

- 2026-06-15: Scoped via design interview; built the four primitives + guidance; piloted
  on embedded, docs home, and a v2 handbook. Branch `layout-primitives`, 6 commits, builds
  clean (`yarn build`), not yet PR'd.

### Commits (branch `layout-primitives`)
```
d7850566 docs(layout): document layout primitives for authors and agents
07bf16bc docs(embedded): restore intro paragraph, shorten hero subtitle
b41c7d8e docs(home): tighten hero subtitle to a single line
13ea0c36 docs(home): redesign docs home with layout primitives
3c0449bc docs(guides): add composable-primitives version of End Users Handbook
85dadbb3 feat(layout): add landing-style layout primitives, pilot on Embedded
```
