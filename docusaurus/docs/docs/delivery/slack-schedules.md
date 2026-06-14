---
title: "Export to Slack"
description: "Schedule dashboards and reports to be sent to Slack channels automatically, with filter options, PNG or PDF attachments, and dynamic message variables."
sidebar_label: "Send to Slack"
---

## Introduction

Send scheduled reports and dashboards to your Slack workspace so your team stays in touch with the latest data and can start discussing questions instantly from Slack.

<VideoPlayer src="https://media.holistics.io/1d905253-slack-schedule.mp4" width="1280" height="720" />

:::info Prerequisite
Your workspace must be connected to Slack first. See [Slack integration](/docs/integrations/slack#connect-holistics-to-slack) for the one-time setup.
:::

## Set up a Slack schedule

To set a Slack schedule for a dashboard, in the dashboard view page, click on **Export > Send to Slack**:
<img alt="" title="" src="https://media.holistics.io/bbe79e2d-reporting-slack-schedule-setup-2.png" />

You'll see the following form:
<img alt="Slack schedule modal with new attachment options" src="https://media.holistics.io/7d39b620-reporting-slack-schedule-setup-3.png" />

- **Channels**: Choose the public channels you want to send to. For private channels, please manually type the channel name: e.g. `#top_secret`
- **Controls (optional)**: Customize dashboard controls before sending schedules. You can adjust [Filters](/docs/filters/), [Period Comparison](/docs/period-comparison), and [Date Drill](/docs/interactions/date-drills).
    - Changes made here **will not** affect the main dashboard.
    - You can only modify **existing** controls. New controls **cannot** be created.
- **Frequency**: Set the schedule interval (e.g., every X hours, daily, weekly, monthly, etc.).
- **Exported options**: Choose to export the entire dashboard or individual tabs (if the dashboard has multiple tabs).
- **Attachments** (optional): Attach dashboards as PNG or PDF formats.
- **Message content**: You can customize Slack message using [Slack markup](https://api.slack.com/reference/surfaces/formatting#basic-formatting) and dynamic variables like `{{$dashboard_title}}`, `{{$today}}`, and more. See [Dynamic Variable Support](/docs/delivery/email-schedules#data-schedule-dynamic-variables-support) for details.
- **Failure Recipient Email** (optional): A comma-separated list of email addresses to receive notifications when the Slack schedule fails to deliver, in addition to the schedule creator and the report/dashboard creator. Learn more in [Notify Delivery Failures](/docs/delivery/notify-failed-deliveries).

## Manage Slack schedules

Similar to Email, you can track all of your Slack Schedule from an individual dashboard, or from the global Schedules Management page. Refer to [this section](/docs/delivery/email-schedules#manage-email-schedules) for more details.

## Related

- [Data freshness](/docs/delivery/export-data#data-freshness): how Holistics handles freshness for scheduled exports.
- [Report storage and authorizations](/docs/integrations/slack#permissions-and-data-handling): storage limits, link expiry, and managing Slack authorizations across your team.
