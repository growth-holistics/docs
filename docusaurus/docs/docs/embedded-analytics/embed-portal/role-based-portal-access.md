---
title: "Embed Portal - Role-based Dashboard Access"
sidebar_label: "Role-based Dashboard Access"
description: "Show different dashboards to different user roles by creating multiple Embed Portals and selecting the right one dynamically"
---

:::warning BETA FEATURE
This is a Beta feature. The documentation and feature may change rapidly. You can **[request Beta access](https://form.jotform.com/230511857392457/prefill/684bfbbc30393001e0ede1234b54)** and try it out.
:::

## Introduction

When you embed analytics, different user roles often need to see different dashboards. Your sales team might need revenue and pipeline dashboards, while your operations team needs fulfillment and logistics dashboards. Rather than building a single portal with everything crammed in, you can create separate portals for each role and let your backend pick the right one at embed time.

This is different from [row-level permissions](/docs/embedded-analytics/embed-portal/permission-settings), which control *what data* a user sees within a dashboard. Role-based portal access controls *which dashboards* a user sees in the first place.

**The approach:** Define one `EmbedPortal` per role in AML, then select the right portal via the `object_name` field in the JWT payload. Your backend handles the mapping — users never see or control which portal they're assigned to.


## How it works

Here's how the pieces fit together:

```
Your Backend                        Holistics
┌─────────────────┐
│ User logs in    │
│ Role = "sales"  │──▶ object_name: 'sales_portal'   ──▶ ┌─────────────────┐
└─────────────────┘                                       │  Sales Portal   │
                                                          │  - Revenue      │
                                                          │  - Pipeline     │
┌─────────────────┐                                       └─────────────────┘
│ User logs in    │
│ Role = "ops"    │──▶ object_name: 'ops_portal'     ──▶ ┌─────────────────┐
└─────────────────┘                                       │  Ops Portal     │
                                                          │  - Fulfillment  │
                                                          │  - Logistics    │
                                                          └─────────────────┘
```

Three key things to understand:

1. **Separate portals** — Each role gets its own `EmbedPortal` with only the dashboards relevant to that role
2. **Same credentials** — All portals share the same embed key and secret. You don't need separate credentials per portal
3. **Backend selects** — Your backend sets the `object_name` in the JWT payload, which determines which portal the user sees. Since this value is inside the signed token, users can't tamper with it


## Step-by-step implementation

### Step 1: Define a portal for each role

Create a separate `.embed.aml` file for each role. Each portal includes only the dashboards and datasets that role needs.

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

In your backend, map each user role to the corresponding portal name, and use that when generating the embed token.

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

A common use case is showing different analytics to users based on their subscription tier. Here's a concrete example.

| Plan | Dashboards available | Portal |
|------|---------------------|--------|
| **Basic** | Overview | `basic_portal` |
| **Pro** | Overview, Sales Analytics, Customer Insights | `pro_portal` |
| **Enterprise** | Overview, Sales Analytics, Customer Insights, Executive Summary, Custom Reports | `enterprise_portal` |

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
    sales_analytics,
    customer_insights,
    sales_data,          // dataset for self-service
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
    custom_reports,
    sales_data,          // dataset for self-service
    operations_data,     // dataset for self-service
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
