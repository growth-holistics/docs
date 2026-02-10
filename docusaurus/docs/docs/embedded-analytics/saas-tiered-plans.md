---
title: "Monetize Analytics with Subscription Tiers"
sidebar_label: "SaaS Tiered Plans"
description: "Differentiate your analytics offering by subscription tier — Basic users view dashboards, Pro users explore data, Enterprise users get AI"
---

## Introduction

Turn your embedded analytics into a revenue driver by offering different capabilities at each subscription tier. Basic users get view-only dashboards, Pro users can explore and customize, and Enterprise users get AI-powered insights.

| Plan | Capabilities |
|------|--------------|
| **Basic** | View dashboards |
| **Pro** | View + [Explore data](/docs/embedded-analytics/embed-portal/interactive-embedding) |
| **Enterprise** | View + Explore + [Ask AI](/docs/embedded-analytics/ask-ai) |

This approach lets you:
- **Create upsell opportunities** — Users see the value of higher tiers through feature limits
- **Match pricing to value** — Charge more for self-service exploration and AI
- **Reduce support load** — Higher-tier users answer their own questions

## How it works

You control capabilities through two mechanisms:

1. **Portal contents** — Including datasets enables exploration; omitting them creates a view-only experience
2. **Embed payload settings** — The `settings.ai.enabled` flag controls Ask AI access

```
Basic:      Portal (dashboards only)           → View only
Pro:        Portal (dashboards + datasets)     → View + Explore
Enterprise: Portal (dashboards + datasets) + AI enabled → View + Explore + Ask AI
```

## Step-by-step implementation

### Step 1: Create a portal for each tier

Each tier gets its own portal. The key difference is whether you include datasets.

```aml title="basic_portal.embed.aml"
EmbedPortal basic_portal {
  objects: [
    overview_dashboard,
    // No datasets = view-only experience
  ]
}
```

```aml title="pro_portal.embed.aml"
EmbedPortal pro_portal {
  objects: [
    overview_dashboard,
    sales_analytics,
    customer_insights,
    // highlight-start
    sales_data,          // Dataset enables exploration
    // highlight-end
  ]
}
```

```aml title="enterprise_portal.embed.aml"
EmbedPortal enterprise_portal {
  objects: [
    overview_dashboard,
    sales_analytics,
    customer_insights,
    executive_summary,
    // highlight-start
    sales_data,          // Dataset enables exploration
    operations_data,     // Dataset enables exploration
    // highlight-end
  ]
}
```

**Why datasets matter:**
- Without datasets, users can only view pre-built dashboards
- With datasets, users can click into charts, change groupings, add filters, and save custom views
- Ask AI also requires datasets to answer questions

### Step 2: Select portal and features in your backend

Map each subscription plan to its portal, and enable AI for Enterprise users.

```javascript
const PLAN_PORTAL_MAP = {
  basic:      'basic_portal',
  pro:        'pro_portal',
  enterprise: 'enterprise_portal',
};

function generateEmbedUrl(user) {
  const embed_payload = {
    object_name: PLAN_PORTAL_MAP[user.plan],
    object_type: 'EmbedPortal',
    embed_user_id: user.id,
    embed_org_id: user.orgId,
    // highlight-start
    settings: {
      ai: {
        enabled: user.plan === 'enterprise',  // Only Enterprise gets Ask AI
      }
    },
    // highlight-end
    exp: Math.floor(Date.now() / 1000) + 3600,
  };

  const token = jwt.sign(embed_payload, EMBED_SECRET, { algorithm: 'HS256' });
  return `https://holistics.io/embed/${EMBED_KEY_ID}?_token=${token}`;
}
```

### Step 3: Embed in your frontend

The frontend code is the same regardless of tier — all the logic is in your backend.

```html
<iframe
  src="<%= generateEmbedUrl(currentUser) %>"
  width="100%"
  height="600"
  frameborder="0"
></iframe>
```

## Multi-tenant data isolation

In a SaaS application, you'll also want each customer to see only their own data. Combine portal selection with [row-level permissions](/docs/embedded-analytics/embed-portal/permission-settings) using `user_attributes`.

```javascript
function generateEmbedUrl(user) {
  const embed_payload = {
    object_name: PLAN_PORTAL_MAP[user.plan],
    object_type: 'EmbedPortal',
    embed_user_id: user.id,
    embed_org_id: user.orgId,
    // highlight-start
    user_attributes: {
      client_id: [user.clientId],  // Each client sees only their data
    },
    // highlight-end
    settings: {
      ai: {
        enabled: user.plan === 'enterprise',
      }
    },
    exp: Math.floor(Date.now() / 1000) + 3600,
  };

  const token = jwt.sign(embed_payload, EMBED_SECRET, { algorithm: 'HS256' });
  return `https://holistics.io/embed/${EMBED_KEY_ID}?_token=${token}`;
}
```

This ensures:
- **Portal selection** controls which dashboards and features they get (based on subscription)
- **Row-level permissions** controls which data they see (based on their client/tenant ID)

For setup details, see the [Row-level Permission guide](/docs/embedded-analytics/embed-portal/permission-settings).

## Additional features by tier

Beyond the core view/explore/AI progression, you can gate other features:

| Feature | How to enable | Typical tier |
|---------|---------------|--------------|
| [Personal workspace](/docs/embedded-analytics/embed-portal/identity-workspace-settings#personal-workspace) | `permissions.enable_personal_workspace: true` | Pro+ |
| [Shared workspace](/docs/embedded-analytics/embed-portal/identity-workspace-settings#shared-workspace) | `permissions.org_workspace_role: 'editor'` | Enterprise |
| [Email subscriptions](/docs/embedded-analytics/email-subscriptions) | `settings.allow_data_subscribe: true` | Pro+ |
| [Data export](/docs/embedded-analytics/embed-portal/parameters-reference) | `permissions.allow_dashboard_export: true` | Pro+ |

```javascript
function generateEmbedUrl(user) {
  const embed_payload = {
    object_name: PLAN_PORTAL_MAP[user.plan],
    object_type: 'EmbedPortal',
    embed_user_id: user.id,
    embed_org_id: user.orgId,
    // highlight-start
    permissions: {
      enable_personal_workspace: user.plan !== 'basic',
      org_workspace_role: user.plan === 'enterprise' ? 'editor' : null,
      allow_dashboard_export: user.plan !== 'basic',
    },
    settings: {
      ai: { enabled: user.plan === 'enterprise' },
      allow_data_subscribe: user.plan !== 'basic',
    },
    // highlight-end
    exp: Math.floor(Date.now() / 1000) + 3600,
  };

  const token = jwt.sign(embed_payload, EMBED_SECRET, { algorithm: 'HS256' });
  return `https://holistics.io/embed/${EMBED_KEY_ID}?_token=${token}`;
}
```

## Related guides

- [Role-based portal access](/docs/embedded-analytics/role-based-portal-access) — Show different dashboards to different user roles
- [Interactive embedding](/docs/embedded-analytics/embed-portal/interactive-embedding) — Enable data exploration features
- [Ask AI](/docs/embedded-analytics/ask-ai) — Set up AI-powered analytics
- [Parameters reference](/docs/embedded-analytics/embed-portal/parameters-reference) — Full list of embed payload options
