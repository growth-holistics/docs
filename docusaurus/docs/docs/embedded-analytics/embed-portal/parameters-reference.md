---
title: "Embed Portal Parameters Reference"
sidebar_label: "Parameters Reference"
description: "Complete reference for all Embed Portal parameters including JWT payload parameters and URL customization options"
slug: "/docs/embedded-analytics/embed-portal/parameters-reference"
---

This reference covers all parameters for your embed portal. Use them to control access, permissions, and UI behavior.

Embed Portal supports two types of parameters:

|  | [**Payload parameters**](#payload-parameters-jwt-signed) | [**URL parameters**](#url-parameters-not-signed) |
|--|----------------------------------------------------------|--------------------------------------------------|
| **Location** | [Signed JWT token](/docs/embedded-analytics/security#secret-key) | Appended to embed URL |
| **Purpose** | Security, permissions, data access | UI, navigation, display preferences |
| **User modifiable** | No | Yes |

## Payload Parameters (JWT-Signed)

These parameters are included in your JWT token and control security-sensitive aspects like identity, permissions, and data access.

### Basic Configuration

| Parameter | Type | Description | Required |
|-----------|------|-------------|----------|
| `object_name` | string | Name of your EmbedPortal as defined in `.embed.aml` | Yes |
| `object_type` | string | Must be `'EmbedPortal'` | Yes |
| `exp` | number | [Token expiration](/docs/embedded-analytics/security#token-expiration) time as Unix timestamp (e.g., `1769502969`). Token becomes invalid after this time. | Recommended |

### User Identity

| Parameter | Type | Description | Required |
|-----------|------|-------------|----------|
| `embed_user_id` | string | Unique identifier for the user in your system. See [Identity & Workspace Settings](/docs/embedded-analytics/embed-portal/identity-workspace-settings). | For SSBI features |
| `embed_org_id` | string | Unique identifier for the user's organization. See [Identity & Workspace Settings](/docs/embedded-analytics/embed-portal/identity-workspace-settings). | For org workspaces |
| `embed_user_email` | string | User's email address for [email subscriptions](/docs/embedded-analytics/embed-portal/email-subscriptions) | Required for email subscriptions |

### Data Access

| Parameter | Type | Description | Required |
|-----------|------|-------------|----------|
| `user_attributes` | object | Key-value pairs to control data access via [row-level permissions](/docs/embedded-analytics/embed-portal/permission-settings). Values must be arrays (e.g., `region: ['US']`). <br/>Also serves as [Ask AI context](/docs/ai/context/organization-level) for [Embeddable Ask AI](/docs/embedded-analytics/embed-portal/ask-ai). | If using row-level permissions or Ask AI |

### Settings

| Parameter | Type | Description | Default |
|-----------|------|-------------|---------|
| `settings.ai.enabled` | boolean | Enable [Ask AI](/docs/embedded-analytics/embed-portal/ask-ai) feature | `false` |
| `settings.allow_dashboard_export` | boolean | Allow users to export dashboards | `false` |
| `settings.allow_raw_data_export` | boolean | Allow raw data export (CSV, Excel) | `false` |
| `settings.allow_data_subscribe` | boolean | Enable [email subscriptions](/docs/embedded-analytics/embed-portal/email-subscriptions) | `false` |
| `settings.default_timezone` | string | Timezone for data display (e.g., `"UTC"`, `"America/New_York"`) | Workspace default |
| `settings.allow_dashboard_timezone_change` | boolean | Allow users to change the current dashboard's timezone | `true` |

### Permissions

| Parameter | Type | Description | Default |
|-----------|------|-------------|---------|
| `permissions.enable_personal_workspace` | boolean | Allow user to save dashboards to [personal workspace](/docs/embedded-analytics/embed-portal/identity-workspace-settings#personal-workspace) | `false` |
| `permissions.org_workspace_role` | string | User's role in [organization workspace](/docs/embedded-analytics/embed-portal/identity-workspace-settings#organization-workspace): `'no_access'`, `'viewer'`, `'editor'` | `'no_access'` |

### Full Payload Example

```javascript
const embed_payload = {
  // Required: Portal identification
  object_name: 'customer_analytics',
  object_type: 'EmbedPortal',

  // User identity
  embed_user_id: 'user_123',
  embed_org_id: 'org_456',
  embed_user_email: 'user@example.com',

  // Row-level permissions
  user_attributes: {
    region: ['US', 'EU'],
    company_id: [123],
  },

  // Settings
  settings: {
    default_timezone: 'America/New_York',
    ai: { enabled: true },
    allow_dashboard_export: true,
    allow_raw_data_export: false,
    allow_data_subscribe: true,
  },

  // Workspace permissions
  permissions: {
    enable_personal_workspace: true,
    org_workspace_role: 'editor',
  },

  // Token expiration (Unix timestamp)
  exp: Math.floor(Date.now() / 1000) + 3600,  // Expires in 1 hour
};

// Generate JWT token
const embed_secret = 'YOUR_EMBED_SECRET'; // Replace with your actual secret from Holistics
const token = jwt.sign(embed_payload, embed_secret, { algorithm: 'HS256' });
```

## URL Parameters (Not Signed)

These parameters customize the portal experience through the embed URL. They don't affect security or data access, so they don't require JWT protection.

### URL Structure

```
https://holistics.io/embed/{embed_key_id}/{initial_object}?_token={token}&{query_params}
                           └──────┬─────┘ └──────┬───────┘        └──┬──┘ └─────┬─────┘
                              Embed Key     Path (optional)        Token    Query params
```

| Component | Description |
|-----------|-------------|
| `{initial_object}` | Optional path to control which page opens first |
| `{query_params}` | Optional query parameters for UI customization (see [Query Parameters](#query-parameters)) |

### Initial Object (URL Path)

Control which page loads when the portal opens. Useful for deep-linking users to specific content.

**Supported paths:**
- `/objects/<object_name>` – Open specific dashboard or dataset
- `/ai` – Open Ask AI page (requires `settings.ai.enabled: true`)
- _(empty)_ – Use default (see resolution order below)

**Examples:**
- Dashboard: `https://holistics.io/embed/abc123/objects/sales_dashboard?_token=...`
- Ask AI: `https://holistics.io/embed/abc123/ai?_token=...`

**Resolution order:**
1. URL path (if specified and accessible)
2. `initial_object` in embed definition
3. First object in `objects` list

### Query Parameters

| Parameter | Values | Default | Description |
|-----------|--------|---------|-------------|
| `left_panel_state` | `expanded`, `collapsed` | `collapsed` | Controls the left navigation panel's expand/collapse state |

### URL Examples

| Use case | URL |
|----------|-----|
| Basic embed | holistics.io/embed/abc123?_token=... |
| Open specific dashboard | holistics.io/embed/abc123<strong>/objects/sales_dashboard</strong>?_token=... |
| Open Ask AI page | holistics.io/embed/abc123<strong>/ai</strong>?_token=... |
| Expanded navigation panel | holistics.io/embed/abc123?_token=...&<strong>left_panel_state=expanded</strong> |

## Related Documentation

- [Getting Started](/docs/embedded-analytics/embed-portal/getting-started) - Basic setup and integration
- [Row-level Permission](/docs/embedded-analytics/embed-portal/permission-settings) - Configure data access
- [Identity & Workspace Settings](/docs/embedded-analytics/embed-portal/identity-workspace-settings) - User and organization setup
- [Ask AI](/docs/embedded-analytics/embed-portal/ask-ai) - Enable AI features
- [Email Subscriptions](/docs/embedded-analytics/embed-portal/email-subscriptions) - Schedule email reports
