---
title: "Embed Portal Parameters Reference"
sidebar_label: "Parameters Reference"
description: "Complete reference for all Embed Portal parameters including JWT payload parameters and URL customization options"
slug: "/docs/embedded-analytics/embed-portal/parameters-reference"
---

Embed Portal supports two types of parameters that control different aspects of the embedded experience:

- **Payload parameters**: Included in the JWT token, control security and permissions. These cannot be modified by end users.
- **URL parameters**: Customize the user experience through the embed URL. These don't require JWT protection.

## Payload Parameters (JWT-Signed)

These parameters are included in your JWT token and control security-sensitive aspects like identity, permissions, and data access.

### Basic Configuration

| Parameter | Type | Description | Required |
|-----------|------|-------------|----------|
| `object_name` | string | Name of your EmbedPortal as defined in `.embed.aml` | Yes |
| `object_type` | string | Must be `'EmbedPortal'` | Yes |

### User Identity

| Parameter | Type | Description | Required |
|-----------|------|-------------|----------|
| `embed_user_id` | string | Unique identifier for the user in your system | For SSBI features |
| `embed_org_id` | string | Unique identifier for the user's organization | For org workspaces |
| `embed_user_email` | string | User's email address for notifications | For email subscriptions |

### Data Access

| Parameter | Type | Description | Required |
|-----------|------|-------------|----------|
| `user_attributes` | object | Key-value pairs for [row-level permissions](/docs/embedded-analytics/embed-portal/permission-settings) | If using row-level permissions |

### Settings

| Parameter | Type | Description | Default |
|-----------|------|-------------|---------|
| `settings.default_timezone` | string | Timezone for data display (e.g., `"UTC"`, `"America/New_York"`) | Workspace default |
| `settings.ai` | boolean | Enable [Ask AI](/docs/embedded-analytics/embed-portal/ask-ai) feature | `false` |
| `settings.allow_dashboard_export` | boolean | Allow users to export dashboards | `false` |
| `settings.allow_raw_data_export` | boolean | Allow raw data export (CSV, Excel) | `false` |
| `settings.allow_data_subscribe` | boolean | Enable [email subscriptions](/docs/embedded-analytics/embed-portal/email-subscriptions) | `false` |

### Permissions

| Parameter | Type | Description | Default |
|-----------|------|-------------|---------|
| `permissions.enable_personal_workspace` | boolean | Allow user to save dashboards to personal workspace | `false` |
| `permissions.org_workspace_role` | string | User's role in organization workspace: `'no_access'`, `'viewer'`, `'editor'` | `'no_access'` |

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
    ai: true,
    allow_dashboard_export: true,
    allow_raw_data_export: false,
    allow_data_subscribe: true,
  },

  // Workspace permissions
  permissions: {
    enable_personal_workspace: true,
    org_workspace_role: 'editor',
  },
};

// Generate JWT token
const embed_secret = 'YOUR_EMBED_SECRET'; // Replace with your actual secret from Holistics
const token = jwt.sign(embed_payload, embed_secret, { algorithm: 'HS256' });
```

## URL Parameters (Not Signed)

These parameters customize the portal experience through the embed URL. They don't affect security or data access, so they don't require JWT protection.

### URL Structure

```
https://holistics.io/embed/{embed_key_id}/<initial_object>?_token={token}&left_panel_state={state}
```

| Component | Description |
|-----------|-------------|
| `{embed_key_id}` | Your embed key ID from Holistics |
| `<initial_object>` | Optional path to control which page opens first |
| `{_token}` | JWT token generated from payload parameters |
| `{state}` | Optional query parameters for UI customization |

### Initial Object (URL Path)

Control which page loads when the portal opens. This is useful for deep-linking users directly to specific content.

| Path | Behavior | Example |
|------|----------|---------|
| _(empty)_ | Loads `initial_object` from embed definition, or first object in list | `https://holistics.io/embed/{key_id}?_token=...` |
| `/objects/<object_name>` | Opens specific dashboard or dataset | `https://holistics.io/embed/{key_id}/objects/sales_dashboard?_token=...` |
| `/ai` | Opens Ask AI page (requires `settings.ai: true`) | `https://holistics.io/embed/{key_id}/ai?_token=...` |

#### Priority Order

When determining which page to show:

1. **URL path** (highest priority) - If specified, always used
2. **`initial_object` in `.embed.aml`** - Used if no URL path specified
3. **First object in `objects` list** - Fallback if neither is specified

#### Setting Default via Embed Definition

You can also set the default initial object in your `.embed.aml` file:

```aml title="sales_portal.embed.aml"
EmbedPortal sales_portal {
  objects: [
    sales_overview,
    revenue_trends,
  ],
  // highlight-start
  initial_object: 'sales_overview'  // or 'ai' for Ask AI page
  // highlight-end
}
```

### Query Parameters

| Parameter | Values | Default | Description |
|-----------|--------|---------|-------------|
| `left_panel_state` | `expanded`, `collapsed` | `collapsed` | Controls the left navigation panel visibility |

### URL Examples

**Basic embed (default page, collapsed panel):**
```
https://holistics.io/embed/abc123?_token=eyJhbG...
```

**Open specific dashboard:**
```
https://holistics.io/embed/abc123/objects/sales_dashboard?_token=eyJhbG...
```

**Open Ask AI page:**
```
https://holistics.io/embed/abc123/ai?_token=eyJhbG...
```

**Open with expanded navigation panel:**
```
https://holistics.io/embed/abc123?_token=eyJhbG...&left_panel_state=expanded
```

**Combine: specific dashboard with expanded panel:**
```
https://holistics.io/embed/abc123/objects/revenue_trends?_token=eyJhbG...&left_panel_state=expanded
```

### Frontend Implementation Example

```javascript
// Generate embed URL with customizations
function getEmbedUrl(token, options = {}) {
  const EMBED_KEY_ID = 'your_embed_key_id'; // Replace with your embed key ID
  const baseUrl = `https://holistics.io/embed/${EMBED_KEY_ID}`;

  // Build path based on initial object
  let path = '';
  if (options.initialObject === 'ai') {
    path = '/ai';
  } else if (options.initialObject) {
    path = `/objects/${options.initialObject}`;
  }

  // Build query parameters
  const params = new URLSearchParams({ _token: token });
  if (options.leftPanelState) {
    params.set('left_panel_state', options.leftPanelState);
  }

  return `${baseUrl}${path}?${params.toString()}`;
}

// Usage examples
const token = 'your_generated_jwt_token'; // Replace with the token from your backend
const embedUrl = getEmbedUrl(token, {
  initialObject: 'sales_dashboard',
  leftPanelState: 'expanded'
});
```

## Quick Reference

| Parameter | Location | JWT Signed | Purpose |
|-----------|----------|------------|---------|
| `object_name` | Payload | Yes | Portal identification |
| `object_type` | Payload | Yes | Portal identification |
| `embed_user_id` | Payload | Yes | User identity |
| `embed_org_id` | Payload | Yes | Organization identity |
| `embed_user_email` | Payload | Yes | Email delivery |
| `user_attributes` | Payload | Yes | Row-level permissions |
| `settings.*` | Payload | Yes | Feature toggles |
| `permissions.*` | Payload | Yes | Workspace access |
| Initial object | URL path | No | Page navigation |
| `left_panel_state` | URL query | No | UI preference |

## Related Documentation

- [Getting Started](/docs/embedded-analytics/embed-portal/getting-started) - Basic setup and integration
- [Row-level Permission](/docs/embedded-analytics/embed-portal/permission-settings) - Configure data access
- [Identity & Workspace Settings](/docs/embedded-analytics/embed-portal/identity-workspace-settings) - User and organization setup
- [Ask AI](/docs/embedded-analytics/embed-portal/ask-ai) - Enable AI features
- [Email Subscriptions](/docs/embedded-analytics/embed-portal/email-subscriptions) - Schedule email reports
