---
title: "What is Holistics AI"
sidebar_label: "What is Holistics AI"
description: "AI analytics is only as trustworthy as the foundation it reasons from. Holistics AI reasons from your governed semantic layer using AQL, not from raw schema, which is why its answers stay reliable."
slug: "/docs/ai"
image: "https://media.holistics.io/88896a56-ai-thumbnail.png"
hide_title: true
---

<Hero
  title="What is Holistics AI"
  subtitle="AI analytics that reasons from your governed semantic layer, not raw schema, so the answers stay reliable."
  image="https://media.holistics.io/88896a56-ai-thumbnail.png"
  imageAlt="Holistics AI" />

:::info
Don't see AI in your workspace? [Request access](https://www.jotform.com/230511857392457?betaFeature=Holistics%20AI) to get it enabled.
:::

## Why Holistics AI is structurally different

Most AI analytics tools translate a natural-language question directly into SQL against the raw warehouse schema. The AI has to guess at table joins, canonical date fields, and what business metrics like "revenue" or "active customer" actually mean. The output looks plausible. Often it's silently wrong. Analysts end up verifying every answer.

Holistics AI is built differently. Instead of generating SQL against raw tables, it generates [**AQL**](/as-code/aql/) against your **governed semantic layer**. AQL is a composable query language where metrics are first-class objects: your team's existing definitions of revenue, active customer, retention, and so on. The AI doesn't reinvent business logic; it reuses what you've already defined.

The chain is:

1. **You define business logic once** in AML and AQL: composable, version-controlled, reviewable.
2. **AI generates AQL** (not SQL) from a natural-language question, reusing your governed metric definitions.
3. **Holistics compiles AQL to SQL** deterministically, runs it against your warehouse, and returns the result.

This is why Holistics AI is reliable in places other AI tools aren't: period comparisons, cohort questions, ratios across grains, follow-ups that build on the previous answer. For the full mechanism, including why this approach is more verifiable, governed, and capable than direct text-to-SQL, see [Why Holistics AI is reliable](/docs/ai/architecture).

## What it does

Holistics AI helps you work with data faster using natural language. You can ask questions, explore and visualize data, understand charts and dashboards, and build analytics assets, all through conversation. It works in both **Reporting** and **Development** environments.

<VideoPlayer src="https://cdn.holistics.io/product/ai-explore-data-20260401-857.mp4" autoPlay={false} />

See the full list of capabilities in [What you can do with Holistics AI](/docs/ai/capabilities).

## How AI stays reliable

Every AI answer is grounded in your semantic layer, not raw database tables. Every query goes through the same permission controls as normal Holistics usage. Generated AQL is compact and human-readable, which makes it easier to verify than the wrangled SQL that direct text-to-SQL systems produce. Read the full architecture in [Why Holistics AI is reliable](/docs/ai/architecture).

## Context and customization

The quality of AI answers depends on the context the AI has access to. You can improve results by:

- Enriching your [semantic and reporting layers](/docs/ai/context/semantic-and-reporting-layers) with descriptions, synonyms, and labels
- Defining [custom context](/docs/ai/context/custom-context) for your organization's terminology and conventions
- Adding [conversation context](/docs/ai/context/conversation-context) on the fly

See [What AI uses for context](/docs/ai/context/overview) for the full picture.

## Data security

Your data is protected by design. Holistics AI uses OpenAI with Zero Data Retention enabled: no data sharing and no API call logging. All queries go through your existing permission controls. You can also [bring your own LLM](/docs/ai/bring-your-own-llm) for full control. See [Data access & policy](/docs/ai/data-access-and-policy) for details.

## Setup

Admins can enable AI, control user access, configure data sharing, and connect custom LLM providers from [AI Settings](/docs/ai/ai-settings).

## Where to go next

Pick the path that matches what you're after, whether that's understanding the capabilities, tuning answer quality, or wiring AI into your own stack.

<CardGrid cols={3}>
  <Card title="What you can do" href="/docs/ai/capabilities" cta="See capabilities">
    Explore data, build dashboards, understand charts, and generate assets, all through conversation.
  </Card>
  <Card title="Why it's reliable" href="/docs/ai/architecture" cta="Read the architecture">
    How generating AQL against your semantic layer keeps answers verifiable and governed.
  </Card>
  <Card title="What AI uses for context" href="/docs/ai/context/overview" cta="Improve answers">
    Enrich your semantic layer, define custom context, and add context on the fly.
  </Card>
  <Card title="AI settings" href="/docs/ai/ai-settings" badge="Admins" cta="Configure AI">
    Enable AI, control user access, configure data sharing, and connect custom LLM providers.
  </Card>
  <Card title="Data access & policy" href="/docs/ai/data-access-and-policy" cta="Review the policy">
    What data is sent to AI providers, how it's handled, and the controls you have.
  </Card>
  <Card title="MCP server" href="/docs/ai/connect-external-tools/mcp-server" cta="Connect your tools">
    Connect Holistics AI to your own tools, or run AI functions in your data warehouse.
  </Card>
</CardGrid>

See what's coming next in our [roadmap](/roadmap).
