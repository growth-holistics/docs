---
title: "Slack integration"
description: "Connect Holistics to Slack to schedule dashboards and reports delivered to any channel, and get notified when a metric crosses a threshold via Data Alerts."
sidebar_label: "Slack"
---

Holistics connects to Slack so your team can stay close to the data without leaving the place they already work. This page is the home for everything the Holistics Slack app can do.

## Capabilities

### Send reports and dashboards to Slack
Schedule dashboards (or individual tabs) to land in any Slack channel on a recurring frequency, with PNG or PDF attachments and customizable message content.

![Slack schedule example](https://media.holistics.io/73b76b92-2019-01-Slack.png)

See [Send to Slack](/docs/delivery/slack-schedules) for setup, message formatting, and managing schedules.

### Get notified when data changes
Use [Data Alerts](/docs/delivery/data-alert) to push a Slack message the moment a metric crosses a threshold, instead of waiting for the next scheduled report.

## Coming soon

### Slack AI chatbot
We're working on bringing Holistics AI directly into Slack so you can ask data questions, get answers, and explore metrics in a thread, without switching to Holistics. Watch this page for updates.

## Connect Holistics to Slack

To integrate Slack with Holistics, go to **Organization Settings > Integrations**:

![](https://cdn.holistics.io/product/reporting-slack-schedule-setup-1-20250218-635.png)

- Click **Connect to Slack** and you will be redirected to the Slack authorization page and asked for a Slack team you want to send to. This authorization process is required for any user since Holistics can only post to Slack channels to which the user has access.

  <img alt="Slack authorization" title="" src="https://cdn.holistics.io/docs/data-delivery/slack/slack_authorization.png" width="408" height="489" />

- The first authorization with Slack requires an **admin role**. This authorization determines the Slack team connecting to the Holistics tenant. A Holistics tenant can connect to only 1 Slack team at a time.

  <img alt="Chose Slack team" title="" src="https://cdn.holistics.io/docs/data-delivery/slack/slack_team.png" width="204" height="132" />

To change your Slack team or disable Slack integration, go back to **Organization Settings > Integrations**.

## Manage authorizations

To view and manage all Holistics Slack authorizations of your team:

1. Visit [Holistics on Slack App Directory](https://holistics.slack.com/apps/A8KKGBABX-holistics).
2. Make sure you have selected the correct Slack workspace in the top-right corner.

    <img alt="Slack App Directory" title="" src="https://cdn.holistics.io/docs/data-delivery/slack/slack-app-directory.png" width="1500" height="581" />

3. Go to the **Configuration** tab and manage the authorizations of your team.

    <img alt="Slack App Configuration" title="" src="https://cdn.holistics.io/docs/data-delivery/slack/slack-app-configuration.png" width="1033" height="1216" />

## Permissions and data handling

Holistics only posts to channels the authorizing user has access to. Reports are uploaded directly to your Slack workspace and follow your Slack plan's [file storage limits](https://slack.com/help/articles/115002422943-Message-file-and-app-limits-on-the-free-version-of-Slack#file-storage-limit). Download links Holistics generates for each delivery expire after **1 week**.

:::info
You may need to re-authorize Slack in Holistics to grant the file uploading permission. Visit the **Integration Settings** page, in the Slack Integration section, you will be prompted to authorize Slack again if the current token is outdated. Otherwise, if there is no prompt, the Slack token has enough permission and no further action is needed.
:::
