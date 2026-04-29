---
title: "Data Access & Policy"
sidebar_label: "Data Access & Policy"
description: "Data processing and sharing policies of Holistics AI"
slug: "/docs/ai/data-access-and-policy"
---

Holistics AI is designed with data security in mind. This page explains what data is sent to AI providers, how it's handled, and what controls you have.

## What data Holistics AI can access

To generate accurate, context-aware responses, Holistics AI may use three types of data:

- **Metadata** — Information about the Holistics objects you're working with: titles, labels, descriptions, text blocks, data types, model relationships, formulas, chart settings, AQL code, and git commit messages.
- **Sample data** *(optional)* — A small sample of values from the source database columns you're working with. Enables AI to understand data structure and patterns for more accurate results.
- **Result data** *(optional)* — The output data from charts you're working with, in CSV or image format. Enables AI to provide summaries, insights, and analysis.

## Data shared by feature

Each AI feature uses only the data it needs. Enabling optional data types — sample data and result data — gives AI more to work with and leads to more accurate, insightful responses.

For example, when exploring data: metadata is always required, sample data improves filtering accuracy, and result data enables automated summaries and post-query analysis.


| Feature | Metadata | Sample data | Result data |
|---|---|---|---|
| Explore data | Required | Optional | Optional |
| Visualize data | Required | Optional | Optional |
| Dashboard Ask AI (get explanations, insights or summaries) | Required | Optional | Optional |
| Development copilot (build datasets, dashboards or any analytics codes in Development) | Required | Optional | Optional |
| Generate metadata (field, tag, dataset descriptions) | Required | Optional | — |
| Generate commit and PR description | Required | — | — |
| Get instructions | — | — | — |

## Manage data access

You can manage data sharing under **Organization settings** > **AI settings** > **Data access**.

<img alt="ai-data-access" title="" src="https://cdn.holistics.io/product/ai-ai-settings-data-access-20260403-866.png" width="" height="" />


## Data policy

### AI provider data protections

Holistics uses OpenAI APIs by default, with the following protections in place:

- **Zero Data Retention (ZDR)** is enabled — OpenAI does not store your data after processing.
- **Data sharing** with OpenAI is disabled — your data is not used for training.
- **API call logging** by OpenAI is disabled.
- All processing follows OpenAI's [usage policies](https://openai.com/policies/privacy-policy/) and [API data policies](https://platform.openai.com/docs/guides/your-data).

If you use [your own AI provider](/docs/ai/bring-your-own-llm), you are responsible for configuring data and security controls on your provider's platform, including data sharing and retention settings.

### Holistics' storage and retention

- AI conversations are stored for **30 days**, after which they expire and are deleted.
- Conversations are **encrypted at rest.**

### How queries are executed

All queries are executed by Holistics on behalf of the requesting user. This means your existing [permission controls](/docs/admin/permission-system) — user roles, row-level permissions, and column-level permissions — apply exactly as they would in normal Holistics usage.

The AI provider:
- Does not have direct access to your database
- Cannot write or execute SQL directly — it generates AQL only, which Holistics executes through standard permission controls

Sample data and result data are only transmitted to the AI provider if explicitly enabled in your AI Settings. All data is transmitted over secured connections.

![Query execution flow diagram](https://cdn.holistics.io/product/ai-query-execution-flow2-20251015-821.png)