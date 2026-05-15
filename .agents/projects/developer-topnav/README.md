# Developer Topnav Consolidation

Working doc for the proposed IA reshape that pulls **Analytics-as-Code** (currently a sidebar category inside the Docs topnav) and the existing **API** topnav (which already contains the CLI) into a single **Developer** topnav.

Branch: TBD. Not started.

## Why

Stated trigger: the Docs sidebar is too long. AaC is the cleanest extraction candidate -- it's self-contained, well-namespaced (`/as-code/`, `/docs/development/`, `/docs/git-version-control/`, `/docs/continuous-integration/`, `/docs/cli/` in its current sidebar), and targets an identifiable persona.

Secondary: the `API` topnav already holds CLI content, so the label "API" undersells what's actually there. "Developer" is more honest.

## Decision: Shape A (consolidate)

Pick **Shape A**: one `Developer` topnav holds AaC + CLI + API.

### Why Shape A over Shape B (separate AaC topnav)

- **Audience match.** CLI's own intro positions it for "developers and analysts" doing "analytics development pipeline" work -- syncing AML, compiling AML, validating AML, dbt integration. That's the same persona as the AaC sidebar (git, PR workflow, CI/CD on AML projects). Putting them in the same topnav reflects reality.
- **Sidebar bloat solved.** Removing AaC from Docs is the biggest single win for trimming the left-nav.
- **Fewer topnavs, not more.** Shape B would add a topnav. Shape A keeps the count flat (rename API → Developer).
- **Brand label survives elsewhere.** "Analytics-as-Code" lives on the marketing site, in the AaC overview page title, in SEO -- it doesn't need to be a topnav label to remain the positioning term.

### What we're explicitly accepting as a tradeoff

- Topnav loses the literal "Analytics-as-Code" label. The overview page (`/docs/analytics-as-code/`) keeps the name and the H1.
- API consumers (app developers wiring Holistics into their app) now share a topnav with AaC content (analytics engineers writing AML). Some skim-past for both audiences. Acceptable because the alternative -- two developer-ish topnavs -- creates a worse "which one do I click" problem.

## Proposed shape

```
Topnavs: Docs | Admin | Developer | Embedding | Reference | Visualizations

Developer topnav, sidebar (rough order):
  - Overview (lifted from /docs/analytics-as-code/index)
  - Project & Workspace
  - Version Control (Git)
  - Pull Request Workflow
  - Continuous Integration
  - CLI            <- moved out of API sidebar
  - API Reference  <- existing OpenAPI-generated content
  - (future: SDKs, webhooks)
```

## Open questions

- **Sidebar label for the AaC group inside the Developer topnav.** Current value `Analytics-as-Code` was deliberately renamed *from* `Developer Workflow` in a prior pass (see comment at `sidebars.ts:685`). If we put it under a `Developer` topnav, does the inner group label still need to say "Analytics-as-Code", or does that become redundant against the topnav? Probably yes -- the topnav name is `Developer` (broad), the inner group is `Analytics-as-Code` (specific Holistics concept). Don't collapse them.
- **URL strategy.** Existing URLs are `/as-code/*`, `/docs/development/*`, `/docs/git-version-control/*`, `/docs/continuous-integration/*`, `/docs/cli/*`. Do we re-slug to `/developer/*` for consistency, or leave URLs in place and only re-parent the sidebar? Leaving URLs alone is much safer (no redirect bomb). The sidebars.ts approach we used for the themes move (re-parent only, URLs unchanged) is the precedent.
- **Where does "Analyze with AI / Holistics AI" go?** Not directly in scope, but it's adjacent to AaC content (Cursor MCP, AML AI generation). Could belong under Developer if it's developer-tooling-flavored, or stay in Docs if it's end-user-flavored. Decide before committing.
- **Marketing check.** AaC is positioning. Confirm with marketing/PMM that demoting it from topnav-level label is OK before merging.

## Implementation sketch (when ready)

1. In `sidebars.ts`: build a new `developer` sidebar combining the current AaC sidebar group from `docs` + the current `api` sidebar (including CLI).
2. Remove the AaC group from `docs` sidebar (lines ~685 onwards).
3. In `docusaurus.config.ts`: rename the `API` navbar item label from `API` to `Developer`, point at the new `developer` sidebar.
4. Sanity-check `Embedding` sidebar -- it probably cross-links into AaC; confirm those links still resolve (URLs unchanged if we don't re-slug).
5. `yarn build` to catch broken cross-references.
6. No redirects needed if we don't re-slug.

## Status

- 2026-05-15: scoped during chat. Decision recorded (Shape A). Not implemented.
- Predecessor work: this builds on `amql-reorg` (which split AML/AQL Reference into its own topnav). Same playbook -- extract a coherent sub-area into its own topnav to slim the Docs sidebar.
