---
title: "Holistics Docs"
slug: '/docs/'
sidebar_label: 'Introduction'
description: "Holistics is an AI analytics platform with a programmable semantic layer (AML) and a composable query language for metrics on top (AQL). Every definition is version-controlled as code so AI and humans reason from the same governed business logic."
hide_title: true
---

<Hero
  title="Holistics Docs"
  subtitle="The AI analytics platform built on a programmable semantic layer and analytics-as-code, so AI and humans reason from the same governed business logic." />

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

New to Holistics? Start by understanding the product, then try it hands-on.

### Understand Holistics

<CardGrid cols={2}>
  <Card title="Why Holistics" href="/docs/difference">
    What problem we solve, and how we solve it differently.
  </Card>
  <Card title="How Holistics works" href="/docs/how-holistics-works">
    The architecture and the end-to-end workflow.
  </Card>
  <Card title="Key concepts" href="/docs/key-concepts">
    The terminology and core abstractions you'll see throughout.
  </Card>
  <Card title="Product philosophy" href="/docs/philosophy">
    The principles behind our product decisions.
  </Card>
</CardGrid>

### Try it hands-on

<CardGrid cols={3}>
  <Card title="Walkthrough tutorial" href="/tutorials/getting-started">
    Build a dataset and dashboard step by step.
  </Card>
  <Card title="Sample demo environment" href="https://demo4.holistics.io/demo">
    A live, sample workspace you can poke around in.
  </Card>
  <Card title="Playground" href="https://playground.holistics.io/play">
    Write AQL and AML right in your browser.
  </Card>
</CardGrid>

### Evaluating something specific?

<CardGrid cols={2}>
  <Card title="Holistics AI" href="/docs/ai">
    AI on top of the governed semantic layer.
  </Card>
  <Card title="Open Semantic Layer" href="/docs/open-semantic-layer">
    Query your governed metrics programmatically.
  </Card>
  <Card title="Embedded Analytics" href="/embedded/">
    Put dashboards and AI directly in your product.
  </Card>
  <Card title="Coming from Looker" href="/docs/from-others/looker">
    Map LookML concepts onto Holistics.
  </Card>
</CardGrid>

## Stay in the loop

<CardGrid cols={3}>
  <Card title="Release notes" href="/release-notes/">
    What shipped recently.
  </Card>
  <Card title="Roadmap" href="/roadmap">
    What's coming next.
  </Card>
  <Card title="Community forum" href="https://community.holistics.io">
    Questions, feature requests, tips and tricks.
  </Card>
</CardGrid>

## Older versions of Holistics

This site covers Holistics 4.0. If you're on an earlier version:

- [Docs for Holistics 2.0](https://docs-v2.holistics.io)
- [Docs for Holistics 3.0](https://docs-v3.holistics.io)
