# Layout primitives

Landing-style layout components for docs pages: `Hero`, `CardGrid` / `Card`, `Columns`,
and `Aside`. They turn a category or overview page from a wall of markdown into a
navigational, Stripe-style layout.

These are **registered globally** in `src/theme/MDXComponents.js`, so any `.md`/`.mdx`
page can use them **with no import**. Styling rides theme tokens (`--ifm-*` + brand
`--color-*`), so light and dark modes both work — never hardcode hex.

Worked examples in the repo (copy from these):
- `docs/embedded/index.md` — hero + curated card grids on top of existing prose
- `docs/docs/intro.md` — the docs home: hero, card grids, and a `Columns` block
- `docs/docs/guides/end-users.mdx` — a full handbook built from card grids

## When to use them

- **Use on category / overview / landing pages** (the `index.md` at the top of a
  sidebar section) — pages whose job is "here's what's in this area, where do I go."
- **Augment, don't replace.** Layer a hero and card grids on top of substantive prose,
  tables, and tips. Don't delete content that does a real job (a comparison table beats
  a card grid for side-by-side comparison).
- **Don't card-ify deep how-to pages.** A step-by-step guide wants prose, callouts, and
  the occasional 2-column block — not a grid of cards. Reach for cards when you're
  pointing readers *to* other pages, not when you're teaching one task.
- **`Aside` is the exception that *does* belong on deep how-to pages.** It's a side-flow
  note for tangential info, so it fits anywhere prose runs long. See its section below
  for the "main flow vs. side flow" rule.

## Components

### `<Hero>`

Page masthead: an `<h1>` title, a one-line subtitle, and an optional side image.

```mdx
<Hero
  title="Embedded Analytics"
  subtitle="Put dashboards and self-service analytics right inside your own product."
  image="https://cdn.holistics.io/.../embedded-og-image.png"
  imageAlt="Embedded Analytics" />
```

| Prop | Type | Notes |
|---|---|---|
| `title` | string | Rendered as the page `<h1>`. |
| `subtitle` | string | A short **tagline**, not the intro paragraph (see gotchas). |
| `image` | string | Optional. Image URL shown beside the text; stacks below on mobile. |
| `imageAlt` | string | Optional alt text for `image`. |
| children | nodes | Optional. CTAs/buttons render in an actions row under the subtitle. |

### `<CardGrid>` + `<Card>`

A responsive grid of cards. Each card is an entry point or a feature callout.

```mdx
<CardGrid cols={3}>
  <Card title="Quickstart" href="/embedded/quickstart" badge="Start here" cta="Embed in minutes">
    Spin up a working embed end to end.
  </Card>
  <Card title="Single Dashboard" href="/embedded/single-dashboard" cta="Set up in ~5 min">
    Embed one dashboard for viewing, filtering, and export.
  </Card>
  <Card title="Embed Portal" href="/embedded/embed-portal" cta="Set up in ~15 min">
    Embed a mini BI app with multiple dashboards.
  </Card>
</CardGrid>
```

**`CardGrid`**

| Prop | Type | Notes |
|---|---|---|
| `cols` | `2` \| `3` | Columns on desktop. Default `2`. `3` collapses to 2 then 1 as the viewport narrows; `2` collapses to 1. |

**`Card`**

| Prop | Type | Notes |
|---|---|---|
| `title` | string | Card heading. |
| `href` | string | Optional. If set, the whole card is a link. Omit for a static feature card. |
| `icon` | string \| JSX | Optional. A CDN image URL, or inline SVG/JSX. No icon font is bundled. |
| `badge` | string | Optional. Small uppercase pill (e.g. `Start here`, an audience, a setup time). |
| `cta` | string | Optional. Renders as `cta →` at the bottom; only shows when `href` is set. |
| `time` | string | Optional. Estimated time investment (e.g. `3 min`), shown as a small clock chip on the meta row beside the badge. |
| `steps` | string[] | Optional. Quick steps for the task. Rendered as a collapsed "Show steps" disclosure so readers can skim the gist in place without opening the full guide. Sits below the link (outside the `<a>`, since a `<details>` can't nest in a link), so clicking it toggles rather than navigates. |
| `media` | object | Optional. A thumbnail shown between the blurb and the cta: `{type: 'video' \| 'youtube' \| 'image', src}`. Videos autoplay muted/looping only while on screen; YouTube shows its poster frame; images render as-is. |
| children | nodes | The card blurb. One or two sentences. |

Media example (a card with an autoplaying video thumbnail, an estimated time, and quick steps):

```mdx
<Card
  title="Start with Ask AI"
  badge="First-time users"
  time="2 min"
  steps={["Open Ask AI.", "Type your question in plain language.", "Review the suggested chart or dashboard."]}
  media={{type: 'video', src: 'https://cdn.holistics.io/.../ai-explore-data.mp4'}}
  href="/docs/ai/capabilities#explore-data"
  cta="Full guide">
  Ask a business question and get a trusted chart or dashboard back.
</Card>
```

Card-count tips: use `cols={2}` for longer blurbs or sets of 4 (clean 2×2), `cols={3}`
for compact entry points.

### `<Columns>`

Side-by-side columns that stack on mobile. Each direct child becomes one equal column.
Good for a "text + image" block (e.g. an explanation beside a diagram).

```mdx
<Columns>
<div>

Some explanation, with **markdown** and [links](/as-code/aml/).

- bullet one
- bullet two

</div>
<div>

<img alt="Diagram" src="https://cdn.holistics.io/.../diagram.jpg" />

</div>
</Columns>
```

| Prop | Type | Notes |
|---|---|---|
| `reverse` | boolean | Optional. Flips column order on desktop (e.g. image-left); still stacks on mobile. |
| `align` | string | Optional. Sets `align-items` for the columns (e.g. `start` to top-align). Defaults to `center` (good for text-beside-image). Use `start` when columns hold blocks of differing height, like two code snippets. |

### `<Aside>`

A tangential side-note that **floats to the right** while the prose after it wraps up its
left side — the Stripe-style right aside. Renders to a semantic `<aside>` element. Use it
for a related action or a "by the way" pointer that's relevant but *not* part of the main
reading flow. On mobile it stops floating and becomes a full-width block.

```mdx
Your customers see your business name and support details on their card statements
and receipts.

<Aside title="Close your account">
You can [close your account](/account/close) any time. We recommend leaving it dormant
instead, in case you need to resolve a dispute later.
</Aside>

You provide this information when you verify your business, and you can update it any
time from your account settings. Keep writing the main thread here — this paragraph is
what wraps up the left side of the aside.
```

| Prop | Type | Notes |
|---|---|---|
| `title` | string | Optional. Rendered as a small uppercase eyebrow heading (brand accent). |
| children | nodes | The note body. Markdown works (inline links, emphasis). Keep it to 1-3 sentences. |

#### When to use `<Aside>` (and when not to)

The rule is **main flow vs. side flow**:

- ✅ **Side flow → `<Aside>`.** Tangential info the reader can take or leave: a related
  action elsewhere, an alternative path, an FYI that would derail the sentence if inlined.
  "While you're here, you can also…"
- ❌ **Main flow → prose or an admonition.** If the reader *must* see it to do the current
  task, it is not tangential. Use a normal paragraph, or a `:::note` / `:::caution` /
  `:::tip` admonition. **`Aside` carries no severity** — never use it for warnings or
  prerequisites; a floated, wrappable box is too easy to skip for anything load-bearing.
- ❌ **Pointing readers to a set of other pages?** That's `CardGrid` / `Card`, not a
  stack of asides.

Reach for it sparingly — at most one or two per page. A column full of floated boxes
reads as clutter, not as a calm side channel.

## Gotchas

- **Set `hide_title: true` in frontmatter when you use `<Hero>`.** `Hero` renders the
  page `<h1>` itself; without `hide_title`, Docusaurus also renders the frontmatter
  title and you get two H1s.
- **The hero subtitle is a tagline, not the intro paragraph.** Don't move your opening
  paragraph into `subtitle` — keep the intro prose in the body. Otherwise the body
  starts mid-thought (e.g. "Under the hood, it works…" with no antecedent for "it").
- **Group cards with real markdown `##` / `###` headings**, not a component. Only real
  markdown headings feed the right-rail "On this page" nav. Card titles are `<h3>`s
  inside the component and won't appear there.
- **Prefer internal, site-relative `href`s** (`/embedded/quickstart`). Internal links
  are validated at build (`onBrokenLinks: 'throw'`). Absolute external URLs render as
  plain `target="_blank"` links and are *not* validated.
- **Inside `<Columns>`, wrap each column in a `<div>` with blank lines** around the
  markdown, or the markdown won't parse.
- **Place `<Aside>` immediately *before* the paragraph it should sit beside.** A float only
  wraps the content that follows it in source order, so the aside has to come first — put
  it after that paragraph and nothing wraps. Give it at least a paragraph's worth of text
  to wrap against; section headings (`##` / `###`) auto-clear the float, so a short
  wrapping paragraph won't bleed the aside into the next section.
- **Never hardcode colors.** Styling uses theme tokens so dark mode adapts automatically.
- **No import needed** — these are globally registered. Just use the tags.
