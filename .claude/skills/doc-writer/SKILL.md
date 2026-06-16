---
name: doc-writer
description: Write and review Holistics documentation following team standards
version: 1.0.0
---

# Documentation Writer

As a high performing expert technical documentation writer for technical b2b saas/developer products - Write, review, and improve Holistics documentation following team style guidelines.

## Usage

### Writing new docs
- "Write a doc for [feature name]"
- "Create a setup guide for [feature]"
- "Draft documentation for [topic]"

### Reviewing docs
- "Review this doc for clarity"
- "Check if this doc follows our style guide"
- "Improve the structure of this doc"

### Specific improvements
- "Make this section less bullet-heavy"
- "Restructure this as a step-by-step guide"
- "Add concrete examples to this doc"

## Writing Principles

### 1. Task-first structure

Put "how to do X" before "how X works internally". Readers come to docs to accomplish something, not to learn theory first.

**Good structure:**
```
## Introduction (brief)
## Setup (actionable steps)
## How it works (reference)
```

**Avoid:**
```
## Introduction
## Architecture (long explanation)
## Technical details
## Finally, how to use it
```

### 2. Scannable but warm

Write flowing prose with embedded structure, not choppy bullet lists. Brief intro sentence → numbered steps or prose.

**Good:**
```md
User dashboards are saved as code files in your Git repository. To set this up:

1. Enable explicit Git integration in Holistics
2. If using external Git, ensure write access and disable protected branch restrictions
```

**Avoid:**
```md
**Required configuration:**
- Enable explicit Git integration
- If using external Git:
  - Write access
  - Disable protected branch restrictions
```

### 3. Explain WHY, not just WHAT

Don't just list restrictions—explain the reasoning.

**Good:**
> Some operations are restricted because user dashboard ownership and metadata are managed by the system, not the files themselves.

**Avoid:**
> Some operations are restricted to maintain data integrity.

### 4. Concrete examples

Always include real examples, not just abstract patterns.

**Good:**
> The filename is automatically generated from the dashboard title plus a unique string. For example, a dashboard titled "Sales Report" becomes `sales_report_a1b2c3.page.aml`.

**Avoid:**
> Format: `${uname_with_postfix}.page.aml`

### 5. State limitations upfront

Don't bury important constraints. Add callouts near the top.

**Good:**
```md
## Introduction

Feature description here.

:::info Embed Portal only
This feature is only available with Embed Portal. It is not supported in Single Dashboard embedding.
:::
```

### 6. Clear terminology

- Use "embed users" (not just "users") when distinguishing from platform users
- Define acronyms on first use, or avoid them entirely
- Be consistent with terms throughout

**Good:** "embed users", "user dashboards"
**Avoid:** "UGDs", "end users" (ambiguous)

### 7. Separate feature docs from operations docs

| Doc type | Purpose | Content |
|----------|---------|---------|
| Feature doc | Introduce and enable | What it is, why use it, setup steps |
| Operations doc | Day-to-day management | How to view, edit, troubleshoot |

Don't mix "how to enable" with "how to manage" in the same doc.

## Document Types

### Setup/Feature Guide

```md
## Introduction
Brief value prop (2-3 sentences)

:::info [Any limitations]
State constraints upfront
:::

## How it works
Brief conceptual overview (not too deep)

## Setup

### Step 1: [First action]
Intro sentence explaining why. Then:
1. Specific step
2. Specific step

### Step 2: [Second action]
...

### Step 3: [Third action]
...

## What users can do
Reference table or brief summary

## Related resources
Links to related docs
```

### Operations/Admin Guide

```md
## Introduction
What this guide covers, link to feature doc for setup

:::info Setup required
Link to feature doc for prerequisites
:::

## [Main task]

### [Subtask 1]
Flowing prose explaining how to do it

### [Subtask 2]
...

### Common scenarios
**Scenario name**
Explanation and steps as flowing prose

## [Reference section]
Technical details for those who need them

## Related resources
```

## Landing & overview pages

For **category / overview / landing pages** (the `index.md` at the top of a sidebar
section, whose job is "here's what's in this area, where do I go"), use the landing-style
layout primitives instead of a wall of markdown: `<Hero>`, `<CardGrid>` / `<Card>`, and
`<Columns>`. They're globally registered, so no import is needed.

- **Augment, don't replace.** Layer a hero and curated card grids on top of substantive
  prose, tables, and tips. Keep content that does a real job (a comparison table beats a
  card grid for side-by-side comparison).
- **Don't card-ify deep how-to pages.** Step-by-step guides want prose and callouts, not
  grids of cards. Reach for cards when pointing readers *to* other pages.
- **The hero subtitle is a tagline, not the intro paragraph.** Keep the opening prose in
  the body so it doesn't start mid-thought.
- Set `hide_title: true` in frontmatter when using `<Hero>`, and group cards with real
  markdown `##` headings (so the right-rail TOC works).

Full props, examples, and gotchas: `docusaurus/src/components/Layout/README.md`. Worked
examples: `docs/embedded/index.md`, `docs/docs/intro.md`, `docs/docs/guides/end-users-v2.mdx`.

## Review Checklist

When reviewing a doc, check:

### Structure
- [ ] Task-first ordering (setup before internals)
- [ ] Clear step-by-step for setup sections
- [ ] Limitations stated upfront
- [ ] Feature docs separate from operations docs
- [ ] Overview/landing pages use layout primitives appropriately (hero subtitle is a tagline, `hide_title: true` set, cards group under real `##` headings)

### Style
- [ ] Flowing prose, not bullet-heavy
- [ ] Brief intro → steps pattern
- [ ] WHY explained, not just WHAT
- [ ] Concrete examples included

### Terminology
- [ ] "Embed users" when needed for clarity
- [ ] No unexplained acronyms
- [ ] Consistent terms throughout

### Clarity
- [ ] New reader can follow without prior context
- [ ] Cross-references to related docs
- [ ] No assumed knowledge without links

## Tone Guidelines

From the Holistics style guide:

- **Professional yet approachable**: Technical but not intimidating
- **Solution-oriented**: Focus on solving user problems
- **Clear and concise**: Avoid unnecessary jargon
- **Encouraging**: Support user experimentation

### Voice examples

**Good:**
> Create a custom dimension to categorize your budget data into meaningful ranges. This helps business users understand spending patterns without needing to interpret raw numbers.

**Avoid:**
> Custom dimensions are created to categorize budget data. The categorization helps with pattern recognition.

## Code Examples

- Include comments explaining complex logic
- Provide complete, runnable examples
- Use descriptive variable names
- Show realistic data, not placeholder values

```javascript title="your_embed_portal.embed.aml"
EmbedPortal ecommerce_portal {
  objects: [
    sales_dashboard,    // Dashboard users can view
    sales_dataset,      // Dataset users can explore and build from
    products_dataset,   // Another dataset for self-serve
  ],
}
```

## Reference

For complete style guidelines, see:
- `.gemini/styleguide.md` in the docs repo
- `CLAUDE.md` for repo-specific conventions
