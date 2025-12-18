---
title: "Email Subscriptions for Embed Users"
sidebar_label: "Email Schedules"
description: "Enable your embed users to schedule and receive dashboard data via email"
---

:::warning UNDER DEVELOPMENT
This feature is under development. Planned beta: December 2025. Planned GA: January 2026. Timelines may change.

If you'd like early access, contact [support@holistics.io](mailto:support@holistics.io) to join the waitlist.
:::

## Introduction

Email Subscriptions let embed users schedule dashboards to be emailed automatically, so they can stay up to date without logging into your app.

TODO: add a demo video here

## Embed User Experience

Once you enable Email Subscriptions, your embed users can create and manage their own email schedules directly.

:::info Demo
The final UI may differ from what is shown in these videos.
:::

### Creating an Email Subscription

Users can subscribe to dashboards and receive reports on a schedule that works for them. They can customize what they receive by choosing the frequency, applying filters, and selecting a format like PNG, PDF, CSV, or Excel.

<VideoPlayer width="1698" height="1198" src="https://media.holistics.io/47471202-embed-data-subscription-user-subscribes.mp4" />

### Managing Email Subscriptions

Users can view, edit, pause, or delete their subscriptions from the subscription management panel.

<VideoPlayer src="https://media.holistics.io/54b3ba25-embed-data-subscription-manage.mp4" />

## How to Set Up Email Subscriptions in Embed Portal

To enable Email Subscriptions, add the highlighted parameters to your embed payload:

### Full setup (recommended)
```javascript
const embed_payload = {
  // your embed portal information
  object_type: 'EmbedPortal',
  object_name: 'your_portal_name',

  //highlight-start
  // 1) Required: embed user identity (used to own/manage subscriptions)
  embed_user_id: 'user_123',

  // Optional: organization identifier (recommended for multi-tenant; user identified by embed_org_id + embed_user_id)
  embed_org_id: 'org_123',

  // 2) Required: Email address where subscription emails will be delivered
  embed_user_email: 'user@example.com',

  // 3) Recommended: User attributes used for row-level permissions
  user_attributes: {
    region: 'APAC',
    company_id: 123,
  },

  settings: {
    // 4) Required: embed users need dashboard export permission to set up email subscriptions
    allow_dashboard_export: true,

    // 5) Required: enable the Email Subscriptions feature
    allow_data_subscribe: true,

    // 6) Optional: allow raw data formats (CSV/Excel) in email subscriptions
    allow_raw_data_export: true,
  }
  //highlight-end
}
```

### Minimal setup (required only)

```javascript
const embed_payload = {
  object_type: 'EmbedPortal',
  object_name: 'your_portal_name',
  //highlight-start
  embed_user_id: 'user_123',
  embed_user_email: 'user@example.com',
  settings: {
    allow_dashboard_export: true,
    allow_data_subscribe: true,
  },
  //highlight-end
}
```



## How Embed User Data Is Persisted

Email Subscriptions run on a schedule and may execute when an embed user is not actively using your application. To support this, Holistics stores a minimal set of embed user context from your embed payload so subscriptions can execute reliably and with the correct access controls.

### What Data Is Persisted

When an embed user accesses the embedded iframe, Holistics stores:

- **User identity**: `embed_user_id` and `embed_org_id`, used to [identify the embed user](/docs/embedded-analytics/embed-portal/identity-workspace-settings)
- **Delivery email**: `embed_user_email` (where subscription emails are sent)
- **User attributes**: Values used for [row-level permissions](/docs/embedded-analytics/embed-portal/permission-settings)
- **Object permissions**: Which [dashboards](/docs/embedded-analytics/embed-portal/getting-started#choosing-what-to-embed) the user can access
- **Settings**: Export and subscription settings from the embed payload

Holistics only stores the information needed to execute embedded queries and subscriptions—no additional user profile data.

### How It Works

Subscriptions are just scheduled embeds—executed with the same identity, permissions, and filters as when the user last accessed the portal.

When a subscription runs, Holistics uses the most recently stored embed user context to:

- Resolve the embed user's identity
- Check workspace roles and access settings
- Check the subscription's dashboard (and underlying dataset) access at run time
- Apply row-level permissions via `user_attributes`
- Generate the exported dashboard (and optional raw data attachments if enabled)

### How Users Are Identified

Holistics identifies an embed user using `embed_org_id` + `embed_user_id` (see [Identity and Workspace Settings](/docs/embedded-analytics/embed-portal/identity-workspace-settings)).

### How Updates Are Applied

Your embed payload is the source of truth. Each time an embed user loads the embedded iframe, Holistics refreshes the stored delivery email (`embed_user_email`), attributes, permissions, and settings from your latest payload.

Future subscription runs use this most recently stored state. Changes to access, `user_attributes`, or `embed_user_email` take effect on the subscription's next scheduled execution after the user accesses the embedded iframe.

## Admin Guide: Managing Email Subscriptions

As an admin, you can view and manage all subscriptions created by your embed users.

### Viewing All Email Subscriptions

1. Navigate to **Tools → Embedded Analytics**
2. Select your embed portal
3. Click **Manage subscriptions**

From here, admins can see all email subscriptions across your embed users, including their schedules, formats, and delivery status.

### Managing User Subscriptions

Admins have full control over user subscriptions:

- **Pause**: Temporarily stop email delivery without deleting the subscription
- **Delete**: Permanently remove a subscription
- **View details**: See subscription configuration and delivery history

## FAQ

### What happens if `embed_user_email` changes?

Emails will be delivered to the **updated address** starting with the **next scheduled execution** after the embed user accesses the embedded iframe.

### Can embed users change the delivery email themselves?

**No.** The delivery email is controlled by **your application** via `embed_user_email` in the embed payload—embed users **cannot edit it** in the subscription UI. This is intentional to keep email delivery under your control and reduce the risk of data being sent to an unintended address.


