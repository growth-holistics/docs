---
title: "Embed Portal - Ask AI"
sidebar_label: "Ask AI"
description: "Enable your embed users to explore data and get insights using natural language with Ask AI"
---

## Introduction

Ask AI brings conversational analytics to your embedded application. Your embed users can ask questions in natural language to explore data, get insights, and dig deeper into charts—without needing to write code or understand complex analytics tools.

**For your users:**
- Ask questions in plain language and get instant answers with visualizations
- Explore data without technical knowledge
- Get guided analysis with suggested next steps

**For your business:**
- Empower users to self-serve their analytics needs
- Reduce support requests for data questions
- Increase engagement with your embedded analytics

## Embed User Experience

Once you enable Ask AI, your embed users can interact with data using natural language directly from dashboards.

### Asking Questions

Users can use Ask AI to build charts and explore data directly from dashboard widgets or dataset exploration. They can ask questions like:
- "What were the top 5 products by revenue last month?"
- "Show me the trend of daily active users"
- "Why did sales drop in Q3?"

<!-- TODO: Add video showing Ask AI in embed portal -->
<!-- <VideoPlayer src="https://media.holistics.io/xxx-embed-ask-ai.mp4" /> -->

### Getting Insights from Charts

Users can hover over any chart and click "Ask AI" to get instant insights, explain data, or dig deeper into the data.

<!-- TODO: Add video showing chart insights -->
<!-- <VideoPlayer src="https://media.holistics.io/xxx-embed-ask-ai-chart.mp4" /> -->

## Prerequisites

Before enabling Ask AI in Embed Portal, make sure AI is enabled in your workspace. See [Getting Started with Holistics AI](/docs/ai#getting-started) for instructions.

## How to Set Up Ask AI in Embed Portal

### Enable Ask AI in Embed Portal

To enable AI features for your embed users, set `settings.ai` (boolean) parameters to true in your embed payload:

```javascript
const embed_payload = {
  object_type: 'EmbedPortal',
  object_name: 'your_portal_name',
  embed_user_id: 'user_123',
  embed_org_id: 'org_123',
  //highlight-start
  settings: {
    ai: true,  // Enable Ask AI feature
  }
  //highlight-end
}
```


### Set Ask AI as the Default Page

You can configure the embed portal to open directly to the Ask AI interface. There are two ways to do this:

**Option 1: Using embed definition**

Set the `initial_object` setting in your `.embed.aml` file:

```aml title="sales_portal.embed.aml"
EmbedPortal sales_portal {
  objects: [
    sales_overview,
    revenue_trends,
  ],
  //highlight-start
  initial_object: 'ai'   // Open Ask AI as the default page
  //highlight-end
}
```

**Option 2: Using URL path**

Append `/ai` to your embed URL:

```
https://secure.holistics.io/embed/<embed_key_id>/ai?_token=<generated_token>
```

This option can override the initial object defined in your embed definition, allowing you to dynamically control which page users land on.

## Learn More

For more information about the underlying AI capabilities, see:
- [Holistics AI Overview](/docs/ai)
- [Ask AI in Natural Language](/docs/ai/ask-ai)
- [Explore Dashboards with AI](/docs/ai/explore-dashboards-with-ai)
