---
title: "Export to Slack"
sidebar_label: "Send to Slack"

---

Enabling Slack integration to deliver scheduled reports/dashboards to your Slack team. This helps your team keep in touch with the latest data changes as well as start discussing data questions instantly from Slack.

<figure class='video-container'>
  <video src="https://cdn.holistics.io/docs/data-delivery/slack/slack-schedule.mp4" width="100%" autoplay="autoplay" muted loop controls>
    Sorry, your browser doesn't support embedded videos, 
    but don't worry, you can <a href="https://cdn.holistics.io/report-annotation.mov">download it</a>
    and watch it with your favorite video player!
  </video>
</figure>

<!--
<figure class='video-container'>
  <video src="https://cdn.holistics.io/docs/integration/slack/slack_schedule_no_voice.mp4" width="100%" autoplay="autoplay" muted loop controls>
    Sorry, your browser doesn't support embedded videos, 
    but don't worry, you can <a href="https://cdn.holistics.io/report-annotation.mov">download it</a>
    and watch it with your favorite video player!
  </video>
</figure>-->

## Data Freshness
Slack Schedule always uses **updated data** from the user's database. It **does not** fetch data from our cache.

## Setting Up Slack Schedules

### Configuring Slack Integration
To integrate Slack with Holistics, please visit **Organization Settings > Integrations**:
![](https://cdn.holistics.io/product/reporting-slack-schedule-setup-1-20250218-635.png)

- Just Click **Connect to Slack** and you will be redirected to the Slack authorization page and asked for a Slack team you want to send to. This authorization process is required for any user since Holistics can only post to Slack channels to which the user has access.
  <img alt="Slack authorization" title="" src="https://cdn.holistics.io/docs/data-delivery/slack/slack_authorization.png" width="408" height="489" />

<!--<img alt="" title="" src="https://cdn.holistics.io/docs-images/integrations/slack/slack-schedule-button.png" width="190" height="124" />-->
<!--<img alt="" title="" src="https://cdn.holistics.io/docs-images/integrations/slack/slack-authorization.png" width="444" height="580" />-->

- The first authorization with Slack requires an **admin role**. This authorization determines the Slack team connecting to the Holistics tenant. A Holistics tenant can connect to only 1 Slack team at a time.
  <img alt="Chose Slack team" title="" src="https://cdn.holistics.io/docs/data-delivery/slack/slack_team.png" width="204" height="132" />
  
  To change your Slack team or disable Slack integration, please go back to **Organization Settings > Integrations**.

<!--<img alt="" title="" src="https://cdn.holistics.io/docs-images/integrations/slack/slack-team.png" width="209" height="50" />-->

### Setting up data schedules

To set a Slack schedule for a dashboard, in the dashboard view page, click on **Export > Send to Slack**:
![](https://cdn.holistics.io/product/reporting-slack-schedule-setup-2-20250218-636.png)

You'll see the following form:
![](https://cdn.holistics.io/product/reporting-slack-schedule-setup-3-20250218-637.png)
- **Channels**: Choose the public channels you want to send to. For private channels, please manually type the channel name: e.g. `#top_secret`
- **Controls (optional)**: Customize dashboard controls before sending schedules. You can adjust [Filters](/docs/filters/), [Period Comparison](/docs/period-comparison), and [Date Drill](/docs/date-drills).
    - Changes made here **will not** affect the main dashboard.
    - You can only modify **existing** controls. New controls **cannot** be created.
- **Frequency**: Set the schedule interval (e.g., every X hours, daily, weekly, monthly, etc.).
- **Message Content**: You can customize Slack message using [Slack markup](https://api.slack.com/reference/surfaces/formatting#basic-formatting) and dynamic variables like `{{dashboard_title}}`, `{{today}}`, and more. See [Dynamic Variable Support](/docs/delivery/email-schedules#data-schedule-dynamic-variables-support) for details.

## Report Expiration
:::info Note
The reports sent to Slack Channel expired after **a week**.
:::

Right now, by default, the images posted to Slack are stored in our storage. But the image may contain your sensitive data, so for security reasons,  we don't store it infinitely but will automatically expire the link after 1 week.

***Upcoming resolution***: 
We'll also support uploading the image directly to your Slack workspace, and the images will always be available (please note that there is a [File Storage Limit](https://slack.com/help/articles/115002422943-Message-file-and-app-limits-on-the-free-version-of-Slack#file-storage-limit) in Slack).

If you would love to upload the image directly to Slack, please contact support@holistics.io  and we can enable it for you.


Note that you may need to re-authorize the Slack in Holistics in order to grant the image uploading permission. Visit the **Integration Settings** page, in the Slack Integration section, you will be prompted to authorize Slack again if the current token is outdated. Otherwise, if there is no prompt, that means the Slack token has enough permission and no further action is needed.

## Managing all Slack Schedules

Similar to Email, you can track all of your Slack Schedule from an individual dashboard, or from the global Schedules Management page. Refer to [this section](/docs/delivery/email-schedules#managing-all-email-schedules) for more details.

# Managing all Holistics Slack authorizations of your team

To view and manage all Holistics Slack authorizations of your team, please follow these steps:

1. Visit [Holistics on Slack App Directory](https://holistics.slack.com/apps/A8KKGBABX-holistics) 
2. Make sure you have selected the correct Slack workspace in the top-right corner
    
<img alt="Slack App Directory" title="" src="https://cdn.holistics.io/docs/data-delivery/slack/slack-app-directory.png" width="1500" height="581" />
    
3. Go to the **Configuration** tab and manage the authorizations of your team.

<img alt="Slack App Configuration" title="" src="https://cdn.holistics.io/docs/data-delivery/slack/slack-app-configuration.png" width="1033" height="1216" />
