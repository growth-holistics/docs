---
title: "Analytics-as-Code"
sidebar_label: "Overview"
slug: "/docs/analytics-as-code/"
description: "Analytics-as-code is the durability backbone behind Holistics' expressive semantic layer. Every definition is code, version-controlled, and reviewable, which unlocks governance, composability, developer ergonomics, AI extensibility, and automation."
hide_title: true
---

<Hero
  title="Analytics-as-Code"
  subtitle="Every definition is code in Git: version-controlled, reviewable, and durable inside modern engineering workflows." />

Analytics-as-code is the **durability backbone** behind Holistics' programmable semantic layer ([AML](/reference/aml/)) and composable query language ([AQL](/as-code/aql/)). The semantic layer is what lets AI and humans reason from real business definitions; analytics-as-code is what keeps those definitions durable, evolvable, and useful inside modern engineering workflows.

For the full positioning argument, see [Why Holistics](/docs/difference).

## What "analytics-as-code" means here

Every definition in Holistics is **code, in a Git repository**:

- **Models, datasets, dashboards, relationships**: written in [AML](/reference/aml/), the typed declarative language
- **Metrics**: written in [AQL](/as-code/aql/), composable and reusable
- **Permissions, user attributes, environments**: also defined declaratively in code

You can edit through the GUI or write code directly in [AML Studio](/docs/development/aml-studio). Both write to the same underlying code base. Two-way sync means data teams and analytics engineers don't have to choose one workflow over the other.

## What treating analytics as code unlocks

Many BI tools offer "Git export" or YAML modeling as a developer-experience add-on. In Holistics, code is the substrate, which means several capabilities follow at once:

- **Governance.** Every definition has history, authorship, review, branches, environments, and rollback. The same engineering rigor that protects production code now protects business logic. ([See below](#governance-durable-reviewable-traceable-business-logic).)
- **Composability and reuse.** Many BI tools call themselves "analytics-as-code" but use YAML, which is schemaless, untyped, and forces Jinja-template workarounds for any reuse. [AML](/reference/aml/) is a typed language built for analytics: real types, real abstractions ([modules](/reference/aml/module), [extends](/reference/aml/extend), [partials](/reference/aml/partial), [constants](/reference/aml/constant), [string interpolation](/reference/aml/string-interpolation), [conditionals](/reference/aml/if-else)), and real IDE tooling. See [AML vs YAML](/as-code/amql/aml-vs-yaml) for the full argument.
- **Developer ergonomics.** Type checking at compile time, autocomplete and go-to-definition in [AML Studio](/docs/development/aml-studio), [inspectable compiled SQL](/as-code/aql/), and a [CLI](/docs/cli/) for local development against the editor of your choice.
- **AI extensibility.** AI agents can read, write, and edit structured code; that's far harder against opaque GUI configurations. Holistics AI generates AQL against the same code your team wrote, and external tools can drive the system through the [MCP server](/docs/ai/connect-external-tools/mcp-server) or [API](/api/).
- **Automation.** [CI/CD validation](/docs/continuous-integration/), [auto-publish on merge](/docs/continuous-integration/auto-publish), programmatic deploys, and [dynamic environments per branch](/docs/continuous-integration/dynamic-dev-prod-environment).

## Governance: durable, reviewable, traceable business logic

Governance is the most load-bearing benefit of analytics-as-code in a BI context, because business definitions drift faster than application code and the consequences of drift are silent. Code-as-substrate makes drift visible and reversible.

| Capability | What it enables |
|---|---|
| **History & authorship** | Every change has an author, a timestamp, and a diff. Disputes about "who changed the revenue definition?" are answered in seconds. |
| **Pull request review** | Wrong logic doesn't get merged silently. The same review discipline that protects production code now protects business definitions. |
| **Branches** | Experiment in isolation. Test a new metric definition on real data without affecting production users. |
| **Environments** | Develop in dev, validate in staging, deploy to prod through a real promotion workflow. |
| **CI/CD validation** | AML compiles. Type-check business logic before merge. Catch breaks before users do. |
| **Inspectable compiled SQL** | AQL compiles deterministically to SQL, and the output is visible. Trust in human-written *and* AI-written queries comes from being able to see exactly what runs. |
| **Rollback** | Reverting a problematic change is one Git operation, not a forensic exercise. |

The cumulative effect: the semantic layer gets **stronger over time** rather than drifting. Business logic improves through review. Metric definitions stay consistent across human and AI consumers. Embedded customer-facing analytics share the same governed substrate as internal dashboards.

## How AI benefits from this

Holistics AI generates [AQL](/as-code/aql/), not raw SQL, against your governed semantic layer. That's only meaningful if the semantic layer is actually governed. Analytics-as-code is what makes "governed" real:

- AI reuses metric definitions you've **reviewed and merged**, not ad-hoc fragments
- AI's queries compile to inspectable SQL you can verify
- When you improve a metric definition through a PR, every AI answer that uses that metric improves with it instantly, without retraining
- Permission checks happen on the same code-defined access controls humans use

See [Why Holistics AI is reliable](/docs/ai/architecture) for the mechanism in detail.

## Where to go from here

### The basics

Get comfortable with the core code workflow: version control, the end-to-end loop, and how dev and prod stay separate.

<CardGrid cols={3}>
  <Card title="Version control with Git" href="/docs/git-version-control/" cta="Read the guide">
    Branches, history, and rollback for your analytics code base.
  </Card>
  <Card title="Quickstart" href="/docs/quickstart" badge="Start here" cta="Try it end to end">
    Connect, model, develop, and publish in one pass.
  </Card>
  <Card title="Code deployment (dev/prod)" href="/docs/development/dev-prod-mode" cta="Read the guide">
    How dev and prod separation works when you ship changes.
  </Card>
</CardGrid>

### Code review

Wrong logic shouldn't merge silently. Bring pull request review to your business definitions, with GitHub or GitLab.

<CardGrid cols={2}>
  <Card title="Pull request workflow" href="/docs/continuous-integration/pr-workflow-auto-deploy" cta="Read the guide">
    The PR loop in Holistics, from branch to merge.
  </Card>
  <Card title="GitHub PR workflow" href="/docs/continuous-integration/github-pr-workflow" cta="Connect GitHub">
    Wire up pull requests against a GitHub repository.
  </Card>
  <Card title="GitLab MR workflow" href="/docs/continuous-integration/gitlab-mr-workflow" cta="Connect GitLab">
    Wire up merge requests against a GitLab repository.
  </Card>
  <Card title="Code search" href="/docs/development/code-search" cta="Read the guide">
    Search across your analytics code base to find what to review.
  </Card>
</CardGrid>

### CI/CD

Automate validation and deployment so breaks get caught before users do.

<CardGrid cols={3}>
  <Card title="CI/CD overview" href="/docs/continuous-integration/" cta="Read the guide">
    Automated validation and deployment for analytics code.
  </Card>
  <Card title="Validation API" href="/docs/continuous-integration/validation-api" cta="Read the guide">
    Validate AML changes inside your own CI pipeline.
  </Card>
  <Card title="Auto-publish" href="/docs/continuous-integration/auto-publish" cta="Read the guide">
    Deploy automatically once a change is merged.
  </Card>
</CardGrid>

### Multi-environment

Run dev, staging, and prod against different warehouses and schemas, with a real promotion workflow.

<CardGrid cols={3}>
  <Card title="Dynamic data sources" href="/docs/development/dynamic-data-source" cta="Read the guide">
    Point each environment at a different warehouse.
  </Card>
  <Card title="Dynamic schemas" href="/docs/development/dynamic-schema" cta="Read the guide">
    Use a different schema per environment.
  </Card>
  <Card title="Dynamic environments" href="/docs/continuous-integration/dynamic-dev-prod-environment" cta="Read the guide">
    Full environment promotion patterns, including per-branch envs.
  </Card>
</CardGrid>

### Integrations

Fit Holistics into the rest of your stack and your local editor workflow.

<CardGrid cols={2}>
  <Card title="dbt integration" href="/docs/dbt-integration/" cta="Read the guide">
    Work alongside dbt for upstream transformation.
  </Card>
  <Card title="Local agentic dev" href="/docs/development/local-agentic-development" cta="Read the guide">
    Work in your editor (or with a coding agent) using the Holistics CLI.
  </Card>
</CardGrid>
