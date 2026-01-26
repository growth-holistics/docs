---
title: "Embed Portal - Getting started"
sidebar_label: "Getting Started"
description: "This guide walks you through creating your first Embed Portal by defining objects in a .embed.aml file, publishing to production, and integrating the portal into your application with self-service analytics capabilities"
---

:::warning BETA FEATURE
This is a Beta feature. The documentation and feature may change rapidly. You can **[request Beta access](https://form.jotform.com/230511857392457/prefill/684bfbbc30393001e0ede1234b54)** and try it out.
:::


:::important Pre-requisite to use Embed Portal
* You need to [**enable git flow**](/docs/git-version-control)
* If you [connect Holistics to your own repository](/docs/git-version-control/external-git), you need to make sure there is [**no protected branch restrictions**](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/managing-a-branch-protection-rule)
:::

## Overview

Creating an Embed Portal involves four main steps:

<img alt="embed portal getting started" title="Embed Portal Getting Started" src="https://media.holistics.io/347e2a6d-embed-portal-getting-started.png" />


**Setup in Holistics** <br/>
**1. Define** your portal in a `.embed.aml` file <br/>
**2. Generate** embed credentials <br/>

**Integrate into your application** <br/>
**3. Backend** Token Generation <br/>
**4. Frontend** Iframe Presentation <br/>

## Setup in Holistics

### Step 1: Define your portal

#### Create your portal file

* Create a new file in your Development tab with the naming convention: `*.embed.aml`
* Add dashboards and datasets that you want to embed into the Embed Portal

```tsx title="sales_portal.embed.aml"
EmbedPortal sales_portal { // object with a unique name
  objects: [ // array containing the dashboard and dataset names.
    sales_overview,    // dashboard
    revenue_trends,    // dashboard
    sales_data,        // dataset
    // Since objects are unique across your Holistics instance, you can simply list the object names
    // Holistics automatically detects whether each object is a dashboard or dataset.

  ],
}
```

#### Choosing What to Embed

- **Dashboards**: Deliver instant, actionable insights through pre-built reports—no configuration required.

- **Datasets**: Enable powerful data exploration—let users slice and dice data to create custom visualizations on demand.

#### Preview in development

You can preview your embed portal before publishing to production by navigating to the **Preview** tab. It helps you validate changes, catch errors, and test configurations in development.

<VideoPlayer 
  src="https://media.holistics.io/932dc39e-Preview-Embed-Portal-in-Development.mp4"
  poster="https://media.holistics.io/939271d6-preview-embed-portal-in-development.png"
  title="Preview Embed Portal in Development"
  autoPlay={false}
/>


#### Publish to production

Once you're satisfied with the preview, publish your portal to make it available for embedding.

For more information, please refer to [**publishing to production**](/docs/development/dev-prod-mode#publishing-to-production-go-live)


### Step 2: Generate embed credentials

1. Navigate to **Tools → Embedded Analytics**
2. Find your published portal in the list
3. Click **Enable** to activate embed credentials
4. Note your **Key ID** and **Secret** - you'll need these for integration

:::note
You only need to generate embed credentials once; the same credentials can be used for all your embedded portals.
:::

## Integrate into your application

### Step 3: Backend Token Generation

To embed your portal into your application, you need to generate secure tokens on your backend.

In your application backend, generate embed tokens using this structure:
```javascript
// Basic embed payload
const embed_payload = {
  object_name: 'customer_analytics',
  object_type: 'EmbedPortal',
  settings: {
    default_timezone: "UTC",
    allow_raw_data_export: false,
  }
};

// Generate token (implementation depends on your backend)
const token = jwt.sign(embed_payload, embed_secret, { algorithm: 'HS256' });
```

### Step 4: Frontend Integration

#### Basic iframe Implementation

```html
<!-- Generate this URL in your backend -->
<iframe  src="https://holistics.io/embed/{embed_key_id}?token={generated_token}"  width="100%"  height="600"  frameborder="0"></iframe>
```

#### Optional: Call API to generate Embedded URL (or embedded token)

```js
// Frontend JavaScript example
async function loadPortal(userId, orgId) {
	// Call your backend to generate token
	const response = await fetch('/api/embed-token', {
		method: 'POST',
		headers: { 'Content-Type': 'application/json' },
		body: JSON.stringify({
      portal: 'customer_analytics',
    })
  });
  const { embedUrl } = await response.json();
  // Update iframe source
  document.getElementById('portal-iframe').src = embedUrl;
}
```

## Next Steps

Once you have your basic embed working, explore these capabilities:

- **[Parameters Reference](/docs/embedded-analytics/embed-portal/parameters-reference)** - Complete reference for all payload and URL parameters
- **[Row-level Permission](/docs/embedded-analytics/embed-portal/permission-settings)** - Control which data each user can access
- **[Identity & Workspace Settings](/docs/embedded-analytics/embed-portal/identity-workspace-settings)** - Set up user identities and workspaces
- **[Interactive Embedding](/docs/embedded-analytics/embed-portal/interactive-embedding)** - Enable data exploration and drill-through
