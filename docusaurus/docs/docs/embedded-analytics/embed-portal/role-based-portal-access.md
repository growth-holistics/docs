---
title: "Embed Portal - Role-based Dashboard Access"
sidebar_label: "Role-based Dashboard Access"
description: "Show different dashboards to different user roles by creating multiple Embed Portals and selecting the right one dynamically"
---

:::warning BETA FEATURE
This is a Beta feature. The documentation and feature may change rapidly. You can **[request Beta access](https://form.jotform.com/230511857392457/prefill/684bfbbc30393001e0ede1234b54)** and try it out.
:::

## Introduction

**The problem:** Different user roles need to see different dashboards. Your sales team needs revenue and pipeline dashboards, while your operations team needs fulfillment and logistics dashboards — you don't want everyone seeing everything.

```
 Sales users        ──▶  📊 Revenue, Pipeline
 Operations users   ──▶  📊 Fulfillment, Logistics
 Executives         ──▶  📊 Revenue, Fulfillment, Executive Summary
```

**How this differs from row-level permissions:** [Row-level permissions](/docs/embedded-analytics/embed-portal/permission-settings) control *what data* a user sees within a dashboard (e.g., only US region data). Role-based portal access controls *which dashboards* a user sees in the first place.


## How it works

Your app needs to show different dashboards depending on the user's role. Holistics supports this by letting you define a separate Embed Portal for each role, and your backend selects the right one by setting `object_name` in the embed payload.

```
── 1. Define portals in Holistics ──────────────────────

  sales_portal        ops_portal         exec_portal
  ├ Revenue           ├ Fulfillment      ├ Revenue
  └ Pipeline          └ Logistics        ├ Fulfillment
                                         └ Summary

── 2. Backend selects portal based on role ─────────────

  User (role=sales)      ──▶  object_name: 'sales_portal'
  User (role=ops)        ──▶  object_name: 'ops_portal'
  User (role=executive)  ──▶  object_name: 'exec_portal'

── 3. User sees their dashboards ───────────────────────

  Sales user       sees  📊 Revenue, Pipeline
  Ops user         sees  📊 Fulfillment, Logistics
  Executive        sees  📊 Revenue, Fulfillment, Summary
```

## Step-by-step implementation

### Step 1: Define a portal for each role

Create a separate `.embed.aml` file for each role. Each portal includes only the dashboards and datasets that role needs. (See [Define your portal](/docs/embedded-analytics/embed-portal/getting-started#step-1-define-your-portal) for the basics.)

```aml title="sales_portal.embed.aml"
EmbedPortal sales_portal {
  objects: [
    revenue_overview,    // dashboard
    pipeline_tracker,    // dashboard
    sales_data,          // dataset
  ]
}
```

```aml title="ops_portal.embed.aml"
EmbedPortal ops_portal {
  objects: [
    fulfillment_status,  // dashboard
    logistics_overview,  // dashboard
    operations_data,     // dataset
  ]
}
```

**A few things to note:**
- Dashboards can appear in multiple portals. For example, an "Executive Summary" dashboard could be included in both `sales_portal` and `ops_portal`.
- You need to publish all portals to production for them to be available for embedding. See [Publishing to production](/docs/development/dev-prod-mode#publishing-to-production-go-live).


### Step 2: Select the portal in your backend

In your backend, map each user role to the corresponding portal name, and use that when [generating the embed token](/docs/embedded-analytics/embed-portal/getting-started#step-3-backend-token-generation).

```javascript
// Map roles to portal names
const ROLE_PORTAL_MAP = {
  sales:      'sales_portal',
  operations: 'ops_portal',
  executive:  'executive_portal',
};

function generateEmbedUrl(user) {
  const portalName = ROLE_PORTAL_MAP[user.role];

  const embed_payload = {
    // highlight-start
    object_name: portalName,   // This selects which portal the user sees
    // highlight-end
    object_type: 'EmbedPortal',
    embed_user_id: user.id,
    embed_org_id: user.orgId,
    exp: Math.floor(Date.now() / 1000) + 3600,
  };

  const token = jwt.sign(embed_payload, EMBED_SECRET, { algorithm: 'HS256' });
  return `https://holistics.io/embed/${EMBED_KEY_ID}?_token=${token}`;
}
```

:::info
Portal selection happens inside the JWT token, not in the URL. Since the token is cryptographically signed, users can't switch to a different portal by modifying the URL — they only see what your backend assigns to them.
:::


### Step 3: Embed in your frontend

The frontend code is exactly the same as a single-portal setup. No changes needed — the portal selection is entirely handled by the backend.

```html
<iframe
  src="<%= generateEmbedUrl(currentUser) %>"
  width="100%"
  height="600"
  frameborder="0"
></iframe>
```


## Combining with row-level permissions

Role-based portal access and row-level permissions serve different purposes, and you can use them together for fine-grained control.

| Layer | What it controls | How it works |
|-------|-----------------|--------------|
| **Portal selection** (`object_name`) | Which dashboards the user can access | Backend maps role → portal name |
| **Row-level permissions** (`user_attributes`) | Which data rows the user can see within those dashboards | User attributes filter query results |

For example, you might want sales managers to see the sales portal, but only with data from their own region. Here's how you'd combine both:

```javascript
function generateEmbedUrl(user) {
  const portalName = ROLE_PORTAL_MAP[user.role];

  const embed_payload = {
    // highlight-start
    object_name: portalName,             // Controls which dashboards they see
    // highlight-end
    object_type: 'EmbedPortal',
    embed_user_id: user.id,
    embed_org_id: user.orgId,
    // highlight-start
    user_attributes: {
      region: [user.region],             // Controls which data they see
    },
    // highlight-end
    exp: Math.floor(Date.now() / 1000) + 3600,
  };

  const token = jwt.sign(embed_payload, EMBED_SECRET, { algorithm: 'HS256' });
  return `https://holistics.io/embed/${EMBED_KEY_ID}?_token=${token}`;
}
```

For more on setting up row-level permissions, see the [Row-level Permission guide](/docs/embedded-analytics/embed-portal/permission-settings).


## Example: SaaS with tiered plans

A common use case is showing different dashboards available to users based on their subscription tier. Each higher tier includes everything from the previous tier, plus additional content. Here's a concrete example.

| Plan | Portal | Dashboards | Datasets* |
|------|--------|-----------|----------|
| **Basic** | `basic_portal` | Overview | — |
| **Pro** | `pro_portal` | All Basic dashboards <br/> + **Sales Analytics**, **Customer Insights** | **Sales** |
| **Enterprise** | `enterprise_portal` | All Pro dashboards <br/> + **Executive Summary** | All Pro datasets <br/> + **Operations** |

*Including a [dataset](/docs/embedded-analytics/embed-portal/interactive-embedding) allows users to explore data across the dashboards in the portal.

```aml title="basic_portal.embed.aml"
EmbedPortal basic_portal {
  objects: [
    overview_dashboard,
  ]
}
```

```aml title="pro_portal.embed.aml"
EmbedPortal pro_portal {
  objects: [
    overview_dashboard,
    // highlight-start
    sales_analytics,
    customer_insights,
    sales_data,          // dataset for self-service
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
    sales_data,          // dataset for self-service
    // highlight-start
    executive_summary,
    custom_reports,
    // highlight-end
    // highlight-start
    operations_data,     // dataset for self-service
    // highlight-end
  ]
}
```

```javascript
// Backend: select portal based on subscription plan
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
    exp: Math.floor(Date.now() / 1000) + 3600,
  };

  const token = jwt.sign(embed_payload, EMBED_SECRET, { algorithm: 'HS256' });
  return `https://holistics.io/embed/${EMBED_KEY_ID}?_token=${token}`;
}
```


## Best practices

- **Name portals descriptively** — Use names like `sales_portal` or `enterprise_portal` rather than `portal_1` or `portal_a`. It makes your code and AML definitions easier to maintain.
- **Reuse dashboards across portals** — A dashboard can belong to multiple portals. You don't need to duplicate dashboards just because two roles need to see the same one.
- **Test each portal** — Preview each portal in the Holistics development environment before publishing. Make sure every role sees the right set of dashboards.
- **Keep portal definitions in sync** — When you add a new dashboard, remember to add it to all relevant portals. It's easy to forget a portal when you're focused on one role.
- **Combine with row-level permissions** — Portal selection controls which dashboards a user sees, while row-level permissions control which data they see. Use both together for the most secure setup.
