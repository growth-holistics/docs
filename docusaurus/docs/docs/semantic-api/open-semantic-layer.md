---
title: "Open semantic layer"
sidebar_label: "Open Semantic Layer"
description: "Your metrics shouldn't be locked inside a single tool. Query your Holistics semantic layer from any application."
slug: "/docs/semantic-api/open-semantic-layer"
---

## Your metrics, everywhere

Traditional BI tools lock your metric definitions inside their platform. Define "revenue" in one tool, and you can't use that same logic in a Python script or feed it to an AI agent.

Holistics takes a different approach: **your semantic layer is open**. Once you define a metric in Holistics, you can query it from anywhere - notebooks, internal applications, data pipelines, or any system that makes HTTP requests. One definition, unlimited consumption.

## Why this matters

When your semantic layer is open, you get:

- **Single source of truth** - One metric definition serves dashboards, notebooks, internal apps, and AI agents
- **No vendor lock-in** - Your business logic is accessible via API, not trapped in a proprietary format
- **Governed flexibility** - Centralized definitions with decentralized access means consistency without bottlenecks

This means you can invest in building a rich semantic layer in Holistics without worrying about future flexibility. Your work stays accessible regardless of how your data stack evolves.

## What you can build

With programmatic access to your Holistics datasets, you can extend your metrics beyond dashboards:

| Use case | Description |
|----------|-------------|
| **Enrich analysis in notebooks** | Pull metrics into Jupyter, Python, or R for ad-hoc analysis that goes beyond what dashboards offer |
| **Power internal applications** | Serve trusted numbers to operational tools, admin panels, or customer portals |
| **Connect other BI tools** | Query from Metabase, Looker Studio, or any tool that can make HTTP requests |
| **Unit test metrics in CI/CD** | Validate metric definitions programmatically before deploying changes |
| **Enable AI agents** | Feed governed metrics to LLMs and AI assistants using the [MCP Server](/docs/ai/mcp-server) |

**[Get started with the API tutorial →](/docs/semantic-api/query-data)**

## Related capabilities

- **[MCP Server](/docs/ai/mcp-server)** - Let AI agents query your semantic layer directly
- **[Embedded Analytics](/docs/embedded-analytics/)** - Embed full dashboards in your product
- **[Validation API](/docs/continuous-integration/validation-api)** - Validate AML changes in CI/CD pipelines
