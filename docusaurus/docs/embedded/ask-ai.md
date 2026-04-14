---
title: "Conversational analytics (AI) in embedding"
sidebar_label: "Ask AI"
description: "Enable your embed users to explore data and get insights using natural language with Ask AI"
---

## Introduction

Ask AI brings **conversational analytics to your embedded application**. Your embed users can ask questions in natural language to explore data, get insights, and dig deeper into charts.

<VideoPlayer src="https://media.holistics.io/5f2c8c77-ask-ai-embedded-analytics.mp4" />


## Prerequisite

:::info
Ask AI is only available when you use [Embed Portal](./embed-portal/index.md) method. 
:::

To use embeddable Ask AI , make sure you enabled:
- [AI](/docs/ai): Powers the natural language query capabilities.
- [Embed Portal](https://form.jotform.com/230511857392457/prefill/684bfbbc30393001e0ede1234b54): The embedding framework to integrate Ask AI into your application.

## Enable Ask AI

To enable AI features for your embed users, set `settings.ai.enabled` parameters to true in your embed payload:

```javascript
const embed_payload = {
  object_type: 'EmbedPortal',
  object_name: 'your_portal_name',
  embed_user_id: 'user_123',
  embed_org_id: 'org_123',
  //highlight-start
  settings: {
    ai: {
      enabled: true,  // Enable Ask AI feature
    }
  }
  //highlight-end
}
```

## Configure data access & permissions

Ask AI can only query and return data the current embed user is permitted to see. It automatically enforces your Embed Portal's data permissions.

### Dataset access

Ask AI can query only [datasets included in your Embed Portal](/embedded/embed-portal/#choosing-what-to-embed). If a dataset isn't added to the portal, Ask AI won't be able to use it.

```aml title="sales_portal.embed.aml"
EmbedPortal sales_portal {
  //highlight-start
  objects: [
    sales_dashboard,
    ecom_dataset,       // Ask AI can query this dataset
    marketing_dataset,  // Ask AI can query this dataset
  ]
  //highlight-end
}
```

:::warning
Include at least one dataset in your Embed Portal, otherwise Ask AI won't be able to answer questions.
:::

### Row-level permissions (RLP)

Ask AI runs every query as the current embed user, so [Row-level Permissions](/embedded/embed-portal/permission-settings) are applied automatically. Users only see rows they're permitted to access.


## Set Ask AI as the default page (optional)

You can configure the embed portal to open directly to the Ask AI interface. There are two ways to do this:

### Option 1: Using embed definition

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

### Option 2: Using URL path

Append `/ai` to your embed URL:

```
https://holistics.io/embed/{embed_key_id}/ai?token={generated_token}
```

This option overrides the initial object defined in your embed definition, allowing you to dynamically control which page users land on.

For more URL customization options, see the [Parameters Reference](/embedded/embed-portal/parameters-reference#url-parameters-not-signed).

## Customize Ask AI interface

:::info Coming Soon
This feature is not yet available. We'll update this page when it launches.
:::

You can customize the Ask AI interface in your embed portal to match your product's branding. Customization is defined in the embed portal code (AML), giving you version control and per-portal flexibility.

### What you can customize

- **Logo** - set a global icon or override per UI location (chat page, toolbar, left panel)
- **Assistant name** - rename "Ask AI" to match your product (shown in the sidebar and top-left corner)
- **Intro headline and body** - set your own welcome message on the chat page
- **Prompt placeholder** - guide users with contextual example prompts

### Syntax

Add an `ai` block to your `EmbedPortal` definition:

```aml title="sales_portal.embed.aml"
EmbedPortal sales_portal {
  objects: [
    sales_dashboard,
    ecom_dataset,
  ]

  ai {
    customization: EmbedPortalAiCustomization {
      global {
        icon: 'https://cdn.example.com/logo.png'
        assistant_name: 'Ask Hooli'
      }
      chat_page {
        icon: 'https://cdn.example.com/chat-icon.png'
        intro {
          header: 'Hi, what would you like to know?'
          body: 'Ask questions about your data in natural language.'
        }
        prompt_placeholder: 'Ask me anything, eg: Top 5 products by revenue'
      }
      toolbar {
        icon: 'https://cdn.example.com/toolbar-icon.png'
      }
      left_panel {
        icon: 'https://cdn.example.com/panel-icon.png'
      }
    }
  }
}
```

### Available properties

| Section | Property | Type | Description |
|---------|----------|------|-------------|
| `global` | `icon` | String (URL) | AI assistant avatar displayed globally |
| | `assistant_name` | String | Custom name for the AI assistant |
| `chat_page` | `icon` | String (URL) | Icon on the chat page |
| | `intro.header` | String | Chat intro header text |
| | `intro.body` | String | Chat intro body text |
| | `prompt_placeholder` | String or String[] | Placeholder text in the prompt input |
| `toolbar` | `icon` | String (URL) | AI button icon in toolbar |
| `left_panel` | `icon` | String (URL) | AI icon in the left sidebar |

All fields are optional and fall back to defaults when omitted.

### Icon resolution

Each UI location resolves its icon with a simple fallback:

1. Use the **per-section icon** if set (e.g., `chat_page.icon`, `toolbar.icon`, `left_panel.icon`)
2. Otherwise, fall back to **`global.icon`**
3. If neither is set, use the default Holistics AI icon

This lets you set one icon globally and override specific locations as needed.

## Learn more

For more information about the underlying AI capabilities, see:
- [Holistics AI Overview](/docs/ai)
- [Ask AI in Natural Language](/docs/ai/capabilities)
