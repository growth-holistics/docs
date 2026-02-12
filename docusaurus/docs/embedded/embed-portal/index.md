---
title: "Embed Portal"
slug: "/embedded/embed-portal/"
description: "Allow embedded users to self-serve and customize their own dashboards with Embed Portal"
image: "https://media.holistics.io/e9790219-Embed-Portal.png"
---

:::warning BETA FEATURE
This is a beta feature. The documentation and feature may change rapidly. You can **[request Beta access](https://form.jotform.com/230511857392457/prefill/684bfbbc30393001e0ede1234b54)** and try it out.
:::

## Introduction

Embed Portal allows developers to **embed a mini BI application within their application**. Developers can distribute **multiple dashboards** to embed users, as well as allow **embed users to self-serve and customize their own dashboards**.

![A screenshot of the Holistics Embed Portal interface, showing a customizable dashboard with various charts and metrics integrated within a host application](https://media.holistics.io/a7215f21-embed-portal.png)
<!-- https://www.figma.com/board/L6HcRuuV2SVLcZFWY75W0O/Diagrams-for-Docs--Figjam-?node-id=81-693&t=t8LMZTldeDel2Fih-4 -->

<figure class='video-container'>
    <iframe width="560" height="315" src="https://www.youtube.com/embed/5C0FH87xcRU?si=ZFqua9FPzp127den&autoplay=1&loop=1" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</figure>

Benefits:
- **Easy Content Management**: Add or remove embedded dashboards and datasets through a simple interface. Your analysts can manage embedded content directly without involving your engineering team.
- **Self-Service Analytics**: Let your users [explore data, interact with charts](/embedded/embed-portal/interactive-embedding#feature-2-data-exploration), and [build their own custom dashboards](/embedded/embed-portal/identity-workspace-settings) right within your application.
- **Multi-Tenant Collaboration**: Set up separate organizations with secure data boundaries, where each organization only sees their own data. Within each organization, users can share dashboards and collaborate with customizable permissions for different user roles.
- **Subscription-Based Access**: Control what analytics features each user sees based on their subscription level or user tier. Give premium users access to advanced features while keeping basic features for standard users.
- **Developer-Friendly Setup**: Configure everything through code, test integrations in a sandbox environment, and use preview environments to streamline your development process.


## How it works

1. **Define:** Developers define an *embed portal* that contains multiple data assets (dashboards and datasets) along with settings and permission rules in code.
2. **Publish & Integrate:** After publishing, integrate the portal into your web application using a single embed secret key and iframe.
3. **Access Control:** Row-level permissions defined in datasets apply automatically to all embedded content, with user attributes in the payload determining what data is visible.
4. **User Organization:** Embedded users and organizations are identified via `embed_user_id` and `embed_org_id` parameters, enabling personal workspaces and shared organizational environments.
5. **Self-service Analytics:** Embedded users can explore data, create dashboards, and collaborate based on their permissions—all within your application.

![embed portal overview diagram](https://media.holistics.io/347e2a6d-embed-portal-getting-started.png)


## Prerequisites

Before using Embed Portal, make sure you have:

- **Enabled Advanced features** in your account. See [Enable Embedded Analytics](/embedded/quickstart#enable-embedded-analytics) for instructions.
- **[Enabled git flow](/docs/git-version-control)** for your workspace.
- If you [connect Holistics to your own repository](/docs/git-version-control/external-git), make sure there are [**no protected branch restrictions**](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/managing-a-branch-protection-rule).

<VideoPlayer src="https://media.holistics.io/482fb8f3-enable-embed.mp4" />


## Getting started

Creating an Embed Portal involves four main steps:

**Setup in Holistics** <br/>
**1. Define** your portal in a `.embed.aml` file <br/>
**2. Generate** embed credentials <br/>

**Integrate into your application** <br/>
**3. Backend** Token Generation <br/>
**4. Frontend** Iframe Presentation <br/>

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

#### Choosing what to embed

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

For more information, please refer to [**publishing to production**](/docs/development/dev-prod-mode#publishing-to-production-go-live).


### Step 2: Generate embed credentials

1. Navigate to **Tools → Embedded Analytics**
2. Find your published portal in the list
3. Click **Enable** to activate embed credentials
4. Note your **Key ID** and **Secret** - you'll need these for integration

:::note
You only need to generate embed credentials once; the same credentials can be used for all your embedded portals.
:::

### Step 3: Backend token generation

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

### Step 4: Frontend integration

#### Basic iframe implementation

```html
<!-- Generate this URL in your backend -->
<iframe  src="https://holistics.io/embed/{embed_key_id}?token={generated_token}"  width="100%"  height="600"  frameborder="0"></iframe>
```

#### Optional: Call API to generate embedded URL (or embedded token)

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

## Next steps

Once you have your basic embed working, explore these capabilities:

- **[Parameters Reference](/embedded/embed-portal/parameters-reference)** - Complete reference for all payload and URL parameters
- **[Row-level Permission](/embedded/embed-portal/permission-settings)** - Control which data each user can access
- **[Identity & Workspace Settings](/embedded/embed-portal/identity-workspace-settings)** - Set up user identities and workspaces
- **[Interactive Embedding](/embedded/embed-portal/interactive-embedding)** - Enable data exploration and drill-through
