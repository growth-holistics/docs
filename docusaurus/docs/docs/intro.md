---
title: "Holistics Docs"
slug: '/docs/'
sidebar_label: 'Introduction'
description: "Holistics is an AI analytics platform with a programmable semantic layer (AML) and a composable query language for metrics on top (AQL). Every definition is version-controlled as code so AI and humans reason from the same governed business logic."
---

## What is Holistics?

Holistics is an **AI analytics platform** for teams that need governed, trustworthy answers across dashboards, self-service, and AI.

With Holistics, you can:

- **Trust your AI analytics.** Holistics AI reasons over your governed metric definitions rather than raw tables, so answers stay consistent with the numbers your team already uses.
- **Give business users real self-service.** Business users can answer their own questions inside the governed semantic layer instead of filing analyst tickets. The layer is expressive enough to handle complex follow-ups (cohort retention, period comparisons, ratios across grains), so exploration doesn't dead-end in spreadsheets.
- **Manage analytics like software.** Every model, metric, and dashboard is defined as code, version-controlled in Git, and promoted through environments. Pull requests, code review, and rollbacks all work the way they do for application code.

## How Holistics is built differently

Most BI tools now ground their AI in a semantic layer, but the layer underneath can only express first-order queries (slice, filter, group). AI hits a ceiling on real analytical questions like period comparisons, cohort retention, and ratios across grains, and self-service stops at simple breakdowns. Holistics is built on a deeper foundation:

- **A programmable semantic layer.** Most BI tools define their semantic layer in YAML configs, which are schemaless, error-prone, and require Jinja workarounds for any reuse. Holistics uses [AML](/as-code/aml/), a typed modeling language where models, dimensions, measures, and relationships are first-class language constructs. Modules, extends, partials, conditionals, IDE tooling. A real language built for analytics modeling, not generic key-value configs.
- **A composable query language on top.** Most semantic layers treat metrics as SQL strings that can't combine or reuse. [AQL](/as-code/aql/) treats metrics as first-class composable objects, so period comparisons, cohort retention, and ratios across grains stay inside the metric layer instead of leaking into derived tables and spreadsheets.
- **Analytics-as-code infrastructure.** Most BI tools are UI-first with Git bolted on as an afterthought (if at all). In Holistics, every definition is version-controlled in Git from day one, reviewable through pull requests, and promotable through environments. Code is the source of truth.

<img alt="How Holistics fits in your Data Stack" title="" src="https://cdn.holistics.io/docs/Intro/holistics_fit_data_stack.jpg" />

## Where to start

**Understand Holistics**:

- **[Why Holistics](/docs/difference)**: what problem we solve and how we solve it differently
- **[How Holistics works](/docs/how-holistics-works)**: the architecture and end-to-end workflow
- **[Key Concepts](/docs/key-concepts)**: terminology and core abstractions
- **[Product Philosophy](/docs/philosophy)**: the principles behind our product decisions

**Try it hands-on**:

- **[Walkthrough tutorial](/tutorials/getting-started)**: build a dataset and dashboard step-by-step
- **[Sample demo environment](https://demo4.holistics.io/demo)**: a live, sample workspace you can poke around in
- **[Playground](https://playground.holistics.io/play)**: write AQL and AML in your browser

If you have a specific evaluation in mind: [Holistics AI](/docs/ai) (AI on the governed semantic layer), [Open Semantic Layer](/docs/open-semantic-layer) (query metrics programmatically), [Embedded Analytics](/embedded/) (dashboards and AI in your product), or [Coming from Looker](/docs/from-others/looker).

## Stay in the loop

- **[Release notes](/release-notes/)**: what shipped recently
- **[Roadmap](/roadmap)**: what's coming next
- **[Community forum](https://community.holistics.io)**: questions, feature requests, tips and tricks

## Older versions of Holistics

This site covers Holistics 4.0. If you're on an earlier version:

- [Docs for Holistics 2.0](https://docs-v2.holistics.io)
- [Docs for Holistics 3.0](https://docs-v3.holistics.io)
