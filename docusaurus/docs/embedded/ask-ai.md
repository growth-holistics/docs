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
This feature is under development and expected to release in April 2026.
:::

Once your embed portal is set up, you can customize the Ask AI interface to match your application's look and feel. Customizations are defined in AML so they stay version-controlled and can differ per portal.

**Default:**

<img alt="Default Ask AI page" title="Default Ask AI page" src="https://media.holistics.io/c535f8a8-default-ask-ai.png" />

**Customized:**

<img alt="Customized Ask AI page" title="Customized Ask AI page" src="https://media.holistics.io/94740eb8-customized-ask-ai.png" />

### What you can customize

#### Chat page

The chat page is where users interact with Ask AI - it appears on the AI page, in dashboards, and in data exploration. You can customize the icon, welcome message, and prompt placeholder of the chat page.

<div style={{display: 'flex', gap: '12px', alignItems: 'flex-start'}}>
  <figure style={{margin: 0, flex: 1, minWidth: 0, textAlign: 'center'}}>
    <img alt="Chat page on AI page" src="https://media.holistics.io/b6ff1bac-chat-page-ai-page.png" style={{width: '100%', height: 'auto'}} />
    <figcaption style={{fontWeight: 500}}>Ask AI page</figcaption>
  </figure>
  <div style={{width: '1px', backgroundColor: '#e0e0e0', alignSelf: 'stretch'}} />
  <figure style={{margin: 0, flex: 1, minWidth: 0, textAlign: 'center'}}>
    <img alt="Chat page on dashboard" src="https://media.holistics.io/500b3b06-chat-page-dashboard.png" style={{width: '100%', height: 'auto'}} />
    <figcaption style={{fontWeight: 500}}>Dashboard</figcaption>
  </figure>
  <div style={{width: '1px', backgroundColor: '#e0e0e0', alignSelf: 'stretch'}} />
  <figure style={{margin: 0, flex: 1, minWidth: 0, textAlign: 'center'}}>
    <img alt="Chat page on Explore Data" src="https://media.holistics.io/df543b4c-chat-page-explore-data.png" style={{width: '100%', height: 'auto'}} />
    <figcaption style={{fontWeight: 500}}>Data exploration</figcaption>
  </figure>
</div>

#### Toolbar

The toolbar button is how users open Ask AI from wherever they are - it appears across dashboards, datasets, and widgets. You can customize the icon of the toolbar button.

<figure style={{margin: 0, display: 'inline-block', width: '80%'}}>
  <img alt="Toolbar icon" src="https://media.holistics.io/b2cc8fde-ask-ai-toolbar-icon.png" style={{width: '100%', height: 'auto'}} />
</figure>

#### Left panel

The left panel is the sidebar entry point to Ask AI. You can customize the icon and name of the left panel.

<figure style={{margin: 0, display: 'inline-block', width: '30%'}}>
  <img alt="Left panel icon" src="https://media.holistics.io/cd882773-embed-ask-ai-left-panel.png" style={{width: '100%', height: 'auto'}} />
</figure>

### Syntax

You can customize Ask AI using the `ai` attribute in your `EmbedPortal` definition:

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
        prompt_placeholder: ['Ask me anything, eg: Top 5 products by revenue', 'Try: Show monthly revenue trend', 'Try: Which region has the highest sales?']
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

Here's how each property maps to the interface:

<img alt="Customize Ask AI interface in Embedded Analytics" title="Customize Ask AI interface" src="https://media.holistics.io/231033dc-ask-ai-customization.png" />

### Properties reference

All properties are optional. Only set the ones you need:

| Section | Property | Type | Description |
|---------|----------|------|-------------|
| `global` | `icon` | String (URL) | Default AI assistant icon |
| | `assistant_name` | String | Custom name for the AI assistant |
| `chat_page` | `icon` | String (URL) | Override AI assistant icon for the chat page |
| | `intro.header` | String | Chat intro header text |
| | `intro.body` | String | Chat intro body text |
| | `prompt_placeholder` | String or String[] | Placeholder text in the prompt input. When multiple values are provided, they rotate every 3 seconds |
| `toolbar` | `icon` | String (URL) | Override AI assistant icon for the toolbar button |
| `left_panel` | `icon` | String (URL) | Override AI assistant icon for the sidebar |

#### Icon resolution

You can set a custom icon in four places:

| Property | Where it appears |
|----------|-----------------|
| `global.icon` | Default icon for all UI locations |
| `chat_page.icon` | AI page, dashboard chat panel, Explore Data chat panel |
| `toolbar.icon` | AI button in dashboard, dataset, and widget toolbars |
| `left_panel.icon` | Sidebar navigation |

Each UI location resolves its icon with a fallback: per-section icon > `global.icon` > default Holistics AI icon. This lets you set one icon globally and override specific locations as needed.

For example, with this configuration:

```aml
global {
  icon: 'https://cdn.example.com/logo.png'
}
chat_page {
  icon: 'https://cdn.example.com/chat-icon.png'
}
```

- **Chat page** uses `chat-icon.png` (per-section override)
- **Toolbar** and **left panel** use `logo.png` (fallback to `global.icon`)

## Learn more

For more information about the underlying AI capabilities, see:
- [Holistics AI Overview](/docs/ai)
- [Ask AI in Natural Language](/docs/ai/capabilities)
