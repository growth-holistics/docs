---
title: "Embed Portal - Email Subscription"
sidebar_label: "Email Schedules"
description: "Enable your embed users to schedule and receive dashboard data via email"
---

:::warning UNDER DEVELOPMENT
This feature is under development. The beta version is expected to be available in December 2025, with an official launch in January 2026. Contact [support@holistics.io](mailto:support@holistics.io) to be on our waitlist.
:::

## Introduction

With Email Subscription, your embed users can set up their own schedules to receive dashboard data directly in their email.

TODO: add a demo video here

## Embed User Experience

Once you enable Email Subscription, your embed users can create and manage their own email schedules directly.

:::info Demo
The final UI may differ from what is shown in these videos.
:::

### Creating an Email Subscription

Users can subscribe to dashboards and receive reports on a schedule that works for them. They can customize what they receive by choosing the frequency, applying filters, and selecting a format like PNG, PDF, CSV, or Excel.

<VideoPlayer width="1698" height="1198" src="https://media.holistics.io/47471202-embed-data-subscription-user-subscribes.mp4" />

### Managing Email Subscriptions

Users can view, edit, pause, or delete their subscriptions from the subscription management panel.

<VideoPlayer src="https://media.holistics.io/54b3ba25-embed-data-subscription-manage.mp4" />

## How to Set Up Email Subscription in Embed Portal

To enable Email Subscription, add the highlighted parameters to your embed payload:

```javascript
const embed_payload = {
  // your embed portal information
  object_type: 'EmbedPortal',
  object_name: 'your_portal_name',
  //highlight-start
  embed_user_id: 'user_123',
  embed_org_id: 'org_123',
  embed_user_email: 'user@example.com',
  settings: {
    allow_dashboard_export: true,
    allow_data_subscribe: true,
    allow_raw_data_export: true,          // Optional
  }
  //highlight-end
}
```

| Parameter | Type | Description | Required |
|-----------|------|-------------|----------|
| `embed_user_id` | string | Unique identifier for the embed user | ✅ |
| `embed_org_id` | string | Unique identifier for the embed user's organization | Optional |
| `embed_user_email` | string | Email address where subscriptions will be delivered | ✅ |
| `settings.allow_dashboard_export` | boolean | Enables dashboard export functionality | ✅ |
| `settings.allow_data_subscribe` | boolean | Enables the subscription feature | ✅ |
| `settings.allow_raw_data_export` | boolean | Allows raw data formats (CSV, Excel) | Optional |

## How Embed User Data is Persisted

To execute email subscriptions on schedule, Holistics persists embed user information from your embed payload. This ensures subscriptions can run correctly even when the user is not actively using your application.

### What Gets Persisted

When an embed user accesses the embedded iframe, Holistics extracts and stores the following information:

- **User identity**: `embed_user_id` and `embed_org_id`
- **User attributes**: Values used for [row-level permissions](/docs/embedded-analytics/embed-portal/permission-settings) (e.g., `region`, `company_id`)
- **Permissions**: Workspace roles and access settings (see [Identity and Workspace Settings](/docs/embedded-analytics/embed-portal/identity-workspace-settings))
- **Settings**: Export permissions and subscription settings

### How Updates Work

User information is updated each time the embed user accesses the embedded iframe. The user is identified by the combination of `embed_org_id` + `embed_user_id`. Any changes to user attributes or settings in your embed payload will be persisted and used for future subscription executions.

For more details on how embed users are identified, see [Identity and Workspace Settings](/docs/embedded-analytics/embed-portal/identity-workspace-settings).

## Admin Guide: Managing Email Subscriptions

As an admin, you can view and manage all subscriptions created by your embed users.

### Viewing All Email Subscriptions

1. Navigate to **Tools → Embedded Analytics**
2. Select your embed portal
3. Click **Manage Subscriptions**

From here, admins can see all email subscriptions across your embed users, including their schedules, formats, and delivery status.

### Managing User Subscriptions

Admins have full control over user subscriptions:

- **Pause**: Temporarily stop email delivery without deleting the subscription
- **Delete**: Permanently remove a subscription
- **View details**: See subscription configuration and delivery history
