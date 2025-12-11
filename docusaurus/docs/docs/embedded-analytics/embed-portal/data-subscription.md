---
title: "Embed Portal - Data Subscription"
sidebar_label: "Data Subscription"
description: "Enable your embed users to schedule and receive dashboard data via email with Data Subscription"
---

:::warning UNDER DEVELOPMENT
This feature is under development. Contact [support@holistics.io](mailto:support@holistics.io) to be in our waitlist.
:::

## Introduction

Data Subscription lets your embed users schedule automatic email delivery of dashboard data. Instead of logging in to check reports, they receive insights directly in their inbox on their preferred schedule.

**For your users:**
- Receive data on schedule in their inbox without logging into the app
- Flexible export options from visual formats (PNG, PDF) to raw data (CSV, Excel)

**For your business:**
- Increase user engagement with your analytics
- Keep users connected to your platform
- Reduce "can you send me the report" requests

## Embed User Experience

Once you enable Data Subscription, your embed users can create and manage their own email schedules directly from dashboards.

### Creating a Data Subscription

Users can set up scheduled email delivery by clicking the subscribe icon on any dashboard. They can choose the frequency, format, and apply filters to customize what data they receive.

<!-- TODO: Add GIF showing the create subscription flow -->
<!-- <img src="https://media.holistics.io/xxx-create-data-subscription.gif" alt="Creating a data subscription" /> -->

### Managing Data Subscriptions

Users can view, edit, pause, or delete their subscriptions at any time from the subscription management panel.

<!-- TODO: Add GIF showing the manage subscription flow -->
<!-- <img src="https://media.holistics.io/xxx-manage-data-subscription.gif" alt="Managing data subscriptions" /> -->

## How to Setup Data Subscription in Embed Portal

To enable Data Subscription, configure your embed payload with the required parameters:

```javascript
const embed_payload = {
  object_type: 'EmbedPortal',
  object_name: 'your_portal_name',
  embed_user_id: 'user_123',
  embed_user_email: 'user@example.com',  // Required: where to send emails
  settings: {
    allow_dashboard_export: true,         // Required: enables export functionality
    allow_data_subscribe: true,           // Enables subscription feature
    allow_raw_data_export: true,          // Optional: allows CSV/Excel formats
  }
}
```

| Parameter | Type | Description | Required |
|-----------|------|-------------|----------|
| `embed_user_id` | string | Unique identifier for the user | ✅ |
| `embed_user_email` | string | Email address for delivery | ✅ |
| `settings.allow_dashboard_export` | boolean | Enables dashboard export | ✅ |
| `settings.allow_data_subscribe` | boolean | Enables subscription feature | ✅ |
| `settings.allow_raw_data_export` | boolean | Allows CSV/Excel formats | Optional |

## Admin Guide: Managing Subscriptions

As an admin, you can view and manage all subscriptions created by your embed users.

### Viewing All Subscriptions

1. Navigate to **Tools → Embedded Analytics**
2. Select your embed portal
3. Click **Manage Subscriptions**

From here, you can see all active subscriptions across your embed users, including their schedules, formats, and delivery status.

### Managing User Subscriptions

You have full control over user subscriptions:

- **Pause**: Temporarily stop email delivery without deleting the subscription
- **Delete**: Permanently remove a subscription
- **View details**: See subscription configuration and delivery history
