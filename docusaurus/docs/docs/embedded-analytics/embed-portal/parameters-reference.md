---
title: "Embed portal parameters reference"
sidebar_label: "Parameters Reference"
description: "Complete reference for all Embed Portal parameters including JWT payload parameters and URL customization options"
slug: "/docs/embedded-analytics/embed-portal/parameters-reference"
---

This reference covers all parameters for your embed portal. Use them to control access, permissions, and UI behavior.

**How parameters work:**

```
1. Create payload with parameters          2. Sign payload to create JWT token
   ┌─────────────────────────┐                              │
   │ const payload = {       │                              │
   │   object_name: '...',   │             ┌────────────────▼──────────────┐
   │   embed_user_id: '...', │────────────▶│ jwt.sign(payload, secret)     │
   │   settings: { ... },    │             └────────────────┬──────────────┘
   │   permissions: { ... }  │                              │
   │ }                       │                              │
   └─────────────────────────┘                              │
         Payload params                                     │
                                                            ▼
3. Use token in embed URL                       eyJ0eXAiOiJKV1QiLCJhbGc...
   ┌────────────────────────────────────────────────────────────────────────────┐
   │ https://holistics.io/embed/abc123?_token=eyJ0eXA...&left_panel_state=expanded │
   │                                           └────┬────┘ └──────────┬──────────┘ │
   │                                        Payload params         URL params      │
   │                                        (JWT signed)         (query string)    │
   └────────────────────────────────────────────────────────────────────────────┘
```

Embed Portal supports two types of parameters:

|  | [**Payload parameters**](#payload-parameters-jwt-signed) | [**URL parameters**](#url-parameters-not-signed) |
|--|----------------------------------------------------------|--------------------------------------------------|
| **Location** | [Signed JWT token](/docs/embedded-analytics/security#secret-key) | Appended to embed URL |
| **Purpose** | Security, permissions, data access (e.g., enable/disable raw data export, set row-level data permissions) | UI, navigation, display preferences (e.g., expand/collapse navigation panel, deep-link to specific dashboard) |
| **User modifiable** | No | Yes |

## Payload parameters (JWT-signed)

Payload parameters let you create personalized, secure analytics experiences for each user. These parameters are included in your JWT token and control security-sensitive aspects like identity, permissions, and data access.

Since these are cryptographically signed, users can't modify them—making them perfect for security-critical settings like data access and permissions.

### Basic configuration

Every embed session needs these parameters to identify which portal to load and ensure tokens expire for security.

| Parameter | Type | Description | Required |
|-----------|------|-------------|----------|
| `object_name` | string | Name of your EmbedPortal as defined in `.embed.aml` | Yes |
| `object_type` | string | Must be `'EmbedPortal'` | Yes |
| `exp` | number | [Token expiration](/docs/embedded-analytics/security#token-expiration) time as Unix timestamp (e.g., `1769502969`). Token becomes invalid after this time. | Recommended |

**Example:**

```javascript
const payload = {
  object_name: 'customer_analytics',
  object_type: 'EmbedPortal',
  exp: Math.floor(Date.now() / 1000) + 3600,  // Expires in 1 hour
};
```

### User identity

These parameters identify who's viewing the portal and enable personalized features like saving dashboards, email subscriptions, and organization workspaces.

| Parameter | Type | Description | Required |
|-----------|------|-------------|----------|
| `embed_user_id` | string | Unique identifier for the user in your system. See [Identity & Workspace Settings](/docs/embedded-analytics/embed-portal/identity-workspace-settings). | For SSBI features |
| `embed_org_id` | string | Unique identifier for the user's organization. See [Identity & Workspace Settings](/docs/embedded-analytics/embed-portal/identity-workspace-settings). | For org workspaces |
| `embed_user_email` | string | User's email address for [email subscriptions](/docs/embedded-analytics/embed-portal/email-subscriptions) | Required for email subscriptions |

**Example:**

```javascript
const payload = {
  // ... basic configuration
  embed_user_id: 'user_123',
  embed_org_id: 'org_456',
  embed_user_email: 'user@example.com',
};
```

### Data access

Control which data each user can see by passing attributes that filter queries at the row level. This ensures users only access data they're authorized to view.

| Parameter | Type | Description | Required |
|-----------|------|-------------|----------|
| `user_attributes` | object | Key-value pairs to control data access via [row-level permissions](/docs/embedded-analytics/embed-portal/permission-settings). Values must be arrays (e.g., `region: ['US']`). <br/>Also serves as [Ask AI context](/docs/ai/context/organization-level) for [Embeddable Ask AI](/docs/embedded-analytics/embed-portal/ask-ai). | If using row-level permissions or Ask AI |

**Example:**

```javascript
const payload = {
  // ... basic configuration and user identity
  user_attributes: {
    region: ['US', 'EU'],
    company_id: [123],
    department: ['Sales', 'Marketing'],
  },
};
```

### Settings

Configure feature availability and default behaviors for the embedded portal. These settings control what users can do with the data and how it's displayed.

| Parameter | Type | Description | Default |
|-----------|------|-------------|---------|
| `settings.ai.enabled` | boolean | Enable [Ask AI](/docs/embedded-analytics/embed-portal/ask-ai) feature | `false` |
| `settings.allow_dashboard_export` | boolean | Allow users to export dashboards | `false` |
| `settings.allow_raw_data_export` | boolean | Allow raw data export (CSV, Excel) | `false` |
| `settings.allow_data_subscribe` | boolean | Enable [email subscriptions](/docs/embedded-analytics/embed-portal/email-subscriptions) | `false` |
| `settings.default_timezone` | string | Timezone for data display (e.g., `"UTC"`, `"America/New_York"`) | Workspace default |
| `settings.allow_dashboard_timezone_change` | boolean | Allow users to change the current dashboard's timezone | `true` |

**Example:**

```javascript
const payload = {
  // ... basic configuration and user identity
  settings: {
    default_timezone: 'America/New_York',
    ai: { enabled: true },
    allow_dashboard_export: true,
    allow_raw_data_export: false,
    allow_data_subscribe: true,
    allow_dashboard_timezone_change: true,
  },
};
```

### Permissions

Define what users can create and modify within workspaces. These permissions determine whether users can save their own dashboards or collaborate with their team.

| Parameter | Type | Description | Default |
|-----------|------|-------------|---------|
| `permissions.enable_personal_workspace` | boolean | Allow user to save dashboards to [personal workspace](/docs/embedded-analytics/embed-portal/identity-workspace-settings#personal-workspace) | `false` |
| `permissions.org_workspace_role` | string | User's role in [organization workspace](/docs/embedded-analytics/embed-portal/identity-workspace-settings#organization-workspace): `'no_access'`, `'viewer'`, `'editor'` | `'no_access'` |

**Example:**

```javascript
const payload = {
  // ... basic configuration and user identity
  permissions: {
    enable_personal_workspace: true,
    org_workspace_role: 'editor',  // Options: 'no_access', 'viewer', 'editor'
  },
};
```

### Full payload example

Here's a complete example combining all parameter types together:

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

## URL parameters (not signed)

URL parameters give you flexibility to customize the user interface without regenerating JWT tokens. Use them to control UI elements like navigation panel state, deep-link to specific dashboards, or adjust display preferences.

Since they don't affect security or data access, users can safely modify these parameters by changing the URL—perfect for features like bookmarking specific views or sharing links to particular dashboards.


### URL structure

Understanding the URL structure helps you control where users land and how the portal behaves when it opens.



```
https://holistics.io/embed/{embed_key_id}/{initial_object}?_token={token}&{query_params}
                           └──────┬─────┘ └──────┬───────┘        └──┬──┘ └─────┬─────┘
                              Embed Key     Path (optional)        Token    Query params
```

| Component | Description |
|-----------|-------------|
| `{initial_object}` | Optional path to control which page opens first |
| `{query_params}` | Optional query parameters for UI customization (see [Query parameters](#query-parameters)) |

### Initial object (URL path)

Deep-link users directly to the content they need—whether it's a specific dashboard, dataset, or the Ask AI page. This lets you create targeted links from emails, notifications, or your application's navigation.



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

### Query parameters

Fine-tune the portal's UI behavior with query parameters appended to your embed URL.

| Parameter | Values | Default | Description |
|-----------|--------|---------|-------------|
| `left_panel_state` | `expanded`, `collapsed` | `collapsed` | Controls the left navigation panel's expand/collapse state |

### URL examples

Here are common scenarios showing how to combine URL paths and query parameters:

| Use case | URL |
|----------|-----|
| Basic embed | holistics.io/embed/abc123?_token=... |
| Open specific dashboard | holistics.io/embed/abc123<strong>/objects/sales_dashboard</strong>?_token=... |
| Open Ask AI page | holistics.io/embed/abc123<strong>/ai</strong>?_token=... |
| Expanded navigation panel | holistics.io/embed/abc123?_token=...&<strong>left_panel_state=expanded</strong> |

## Related documentation

- [Getting Started](/docs/embedded-analytics/embed-portal/getting-started) - Basic setup and integration
- [Row-level Permission](/docs/embedded-analytics/embed-portal/permission-settings) - Configure data access
- [Identity & Workspace Settings](/docs/embedded-analytics/embed-portal/identity-workspace-settings) - User and organization setup
- [Ask AI](/docs/embedded-analytics/embed-portal/ask-ai) - Enable AI features
- [Email Subscriptions](/docs/embedded-analytics/embed-portal/email-subscriptions) - Schedule email reports
