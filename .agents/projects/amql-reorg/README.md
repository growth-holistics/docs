# AML & AQL IA Reorganization

Tracks the long-running information-architecture reshape on branch
`sidebar/aml-aql-reference-split` (PR #1597). This file is the picking-up
point for any future agent or contributor.

## Goal

Replace the previous monolithic "AML & AQL" docs section with a Diátaxis-style
split:

- **Concepts, learning, cookbook, troubleshooting** stay in the main left-nav
  Docs sidebar (under "Semantic Layer & Modeling" and "AQL & Metrics").
- **Pure lookup material** (language elements, function signatures, types,
  error codes, AML object schemas) moves under the dedicated **Reference**
  topnav at `/reference/aml/*` and `/reference/aql/*`.

Secondary goals picked up along the way:
- Strip em dashes site-wide per the new `CLAUDE.md` punctuation rule.
- Add a writing-style guideline so future writes don't reintroduce them.

## Current sidebar shape (as of 2026-05-15, post-reframe)

See `docusaurus/sidebars.ts`. Three relevant top-level sections:

### `docs` sidebar
- **AML & Semantic Layer** (renamed from "Semantic Layer & Modeling" in
  `bd8fab57`). Flow: setup → language → building blocks → patterns →
  reusability → operations.
  - Overview (`/docs/modeling/`, rewritten in `fc541f48`)
  - Connect Database
  - AML language intro pages (promoted to top level after dissolving the
    "Modeling as Code (AML)" subcategory): AML Overview, Why AML vs YAML,
    AML Design Principles, AML Examples.
  - Building blocks: Build Data Models, Relationships, Build Datasets
  - Patterns: Modeling Patterns, Aggregate Awareness
  - AML Reusability (top-level): Overview + Reusability Guide + nested
    "Use Cases" subcategory holding the relocated const/extend guides.
    The 7 programmable-construct dupes were dropped from main nav in
    `633de91b` (they remain in Reference > Programmable Constructs).
  - Operations: Date & Time, Joins, Best Practices
  - Import CSV and Find & Organize Content sit at the end before Open
    Semantic Layer (still flagged as outliers; see Open items).
- **AQL & Metrics** (lines 532–689) — reshaped into a learning track:
  Overview → Why AQL vs SQL → 30-min tour → From SQL → Where to Define
  → Foundations → Advanced Patterns → Cookbook → Rules & Best Practices
  → Troubleshooting.

### `reference` sidebar (Reference topnav)
- **AML Reference** (lines 1313–1356)
  - Overview, AML Models (table/query), persistence, field, dataset,
    dataset-field, relationship, dashboard, types, Data Format
    (data/date/number), Programmable Constructs (constant, func, extend,
    partial, string-interpolation, if-else, module).
- **AQL Reference** (lines 1357–1533)
  - Overview, AQL Expressions, Operators, AQL Types, Functions (Table,
    Condition, LOD, Time-Based, Window, Inline reference),
    Functions/Operators Cheatsheets, Error Reference.

## URL / path migrations (with redirects in `redirects.yml`)

| From | To |
|---|---|
| `/as-code/aml/<lang-features>` (constant, func, extend, partial, string-interpolation, if-else, module, reusability-guide) | `/reference/aml/<name>` |
| `/as-code/data-format`, `/as-code/date-format`, `/as-code/number-format` | `/reference/aml/data-format`, `/reference/aml/date-format`, `/reference/aml/number-format` |
| `/as-code/aql/aql-cheatsheet/*` | `/reference/aql/aql-cheatsheet/*` |
| `/reference/error-reference` | `/reference/aql/error-reference` |
| `/as-code/aql/order-of-executions` | `/as-code/aql/order-of-operations` (still under as-code; concept, not reference) |
| AML reference URLs were renamed to the `/reference/aml/` namespace before the file moves; see commit `f36948b8`. AQL similarly via `dce81975`. | |

Physical files were later moved to match URLs so that `slug:` frontmatter
overrides could be dropped:
- 87 AQL reference files: `docs/as-code/reference/*` → `docs/reference/aql/*`
  (commit `53946a3d`). Two left behind in `as-code/reference/`:
  `troubleshooting.md` and `common-relationships-problems.md` (they're
  guide-shaped, surface under "AQL & Metrics > Troubleshooting", not the
  Reference topnav).
- AML reference files were already at `docs/reference/aml/*`; the format
  trio moved later via commit `f9c4fc6b`.

## Major phases (chronological, condensed)

1. **Initial split** (`489fdec6`, `6aae8d03`, `f70880ce`, `e24bab25`) —
   Carved the original AML & AQL section into concepts + a new Reference
   topnav. Re-slugged reference pages to `/reference/*`.
2. **AQL learning track reshape** (`a4f7b642`, `568ccc66`, `04ed0d34`,
   `ad47b6d1`, `32675a26`, `40666938`, `d238951a` and follow-ups) —
   Promoted AQL vs SQL / From SQL above the quickstart, authored a
   numbered Learn arc, merged Foundations + Metrics, and standardized
   the section as "AQL & Metrics".
3. **Cookbook normalization** (`14fdf973` through `2d4f9ca1`) — Dropped
   Knowledge Checkpoint callouts, normalized titles to noun phrases,
   trimmed long intros, retired the "Initial Setup" tabs, merged the
   in-action router into the metrics-by-example landing.
4. **Mechanics & Best Practices dissolution** (`bf8fa917`, `62167cc8`,
   `ae771e41`, `6c3232a1`, `106087bc`, `b1968770`) — Slimmed
   validation-rules to hard constraints, lifted soft guidance into
   best-practices, moved order-of-operations under `/aql/`, dissolved
   the Mechanics category, removed validation-rules from Reference
   topnav.
5. **Em-dash purge** (chunks 1–5, plus the `learn/` and `aql/` passes)
   — Site-wide replacement of em dashes per new style rule. Helper
   script: `fix_emdashes_batch.py` (lives at repo root; can be removed
   once branch lands). Style rule added in `CLAUDE.md`.
6. **AQL Reference IA reshape** (`c9d8e3c4`, `e35f08bc`, `89c51b28`,
   `4cf5cacb`, `34399f90`) — Flattened Building Blocks, added Reference
   overview page, added See-also footers to function reference pages,
   pruned internal "dedicated vs grouped pages" meta-discussion.
7. **AML Reference URL move + file relocations** (`f36948b8`,
   `81082ed3`, `51c05701`, `008b01be`, `7b7d4762`, `53946a3d`,
   `bc7429a0`, `f9c4fc6b`, `867ffe6e`) — Reference URLs landed first,
   physical files moved to match, broken internal links fixed in a
   sweep, redundant `slug:` frontmatter stripped.
8. **Pipe-page strengthening** (`868e3b00`) — Foundations: rewrote
   `as-code/aql/learn/pipe.md` to frame pipe as the signal of AQL's
   composability with an inside-out alternative shown.
9. **AML & Semantic Layer reframe** (`a72b4051`, `633de91b`, `bd8fab57`,
   `fc541f48`, `b48732c8`, `54b93185`) — Parent section renamed parallel
   to "AQL & Metrics". Dissolved the "Modeling as Code (AML)"
   subcategory; promoted intro pages (Overview, Why AML vs YAML, Design
   Principles, Examples). Lifted Reusability to top-level with nested
   "Use Cases" holding relocated const/extend guides (previously
   misplaced under Popular Use Cases). Dropped 7 programmable-construct
   dupes from main nav. Rewrote `/docs/modeling/index.md` with the new
   "setup → language → building blocks → patterns → operations" framing;
   old content archived to `.agents/projects/amql-reorg/archive/`. Moved
   reusability-guide out of `reference/aml/` (it's a guide, not lookup).

## Open items

### Step 2 of the AML reframe (not yet done)

Move `docusaurus/docs/as-code/amql/aml-vs-yaml.md` and
`docusaurus/docs/as-code/amql/design-principles.md` to
`docusaurus/docs/as-code/aml/` with redirects in `redirects.yml`. The
sidebar already references them by docid so no sidebar changes needed,
but the legacy `amql/` folder should be emptied once these last two
pages move.

### Outliers flagged but not actioned

- `docs/import-csv` — data ingestion, not modeling. Could move to a
  future "Data In" area.
- "Find & Organize Content" subcategory — workspace UX, not modeling.
  Could move to Analyze & Share or Admin.

### Pre-existing broken links (unrelated to this branch)

Last `yarn build` flagged three pre-existing API-doc broken links that
were not introduced here: `/docs/data-caching` ×2 and
`/docs/user-attributes` ×1. Leave for a separate fix.

## Helpful pointers

- Redirects appended to `docusaurus/redirects.yml` always carry a
  `# YYYY-MM-DD: <reason>` comment per project convention. New entries
  go at the end.
- Branch is long-running (~150 commits). Use `git log --first-parent
  master..HEAD` for a readable history.
- Helper scripts at repo root (`fix_emdashes_batch.py`,
  `rename_aml_urls.py`) and `emdash-review.md` are one-shot artifacts;
  safe to delete once branch merges.
