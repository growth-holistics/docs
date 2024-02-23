---
title: "Export to Slack"
sidebar_label: "Push to Slack"

---

Enabling Slack integration to deliver scheduled reports/dashboards to your Slack team. This helps your team keeps in touch with the latest data change as well as starts discussing data questions instantly from Slack.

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

## How to Setup

### Configuring Slack Integration

To manage your Slack connections, please visit [Integrations Page](https://secure.holistics.io/manage/integrations)

![Slack Integration](https://cdn.holistics.io/docs/data-delivery/slack/integration_page.png)

Just Click **Connect to Slack** and you will be redirected to Slack authorization page and asked for a Slack team you want to send to. This authorization process is required for any user since Holistics can only post to Slack channels which user has access to.

![Slack authorization](https://cdn.holistics.io/docs/data-delivery/slack/slack_authorization.png)

<!--![](https://cdn.holistics.io/docs-images/integrations/slack/slack-schedule-button.png)-->

<!--![](https://cdn.holistics.io/docs-images/integrations/slack/slack-authorization.png)-->


### Selecting Team
The first authorization with Slack requires an **admin role**. This authorization determines the Slack team connecting to the Holistics tenant. A Holistics tenant can connect to only 1 Slack team at a time.

![Chose Slack team](https://cdn.holistics.io/docs/data-delivery/slack/slack_team.png)

<!--![](https://cdn.holistics.io/docs-images/integrations/slack/slack-team.png)-->


To change your Slack team or disable Slack integration please visit: [Integration Settings](https://secure.holistics.io/manage/integrations)

### Slack Schedule for Report

This feature allows scheduling reports and sending the result to Slack channel.

From the Report you want to set Slack Schedule, select **Schedules > New Slack Schedules**

![](https://cdn.holistics.io/docs/data-delivery/slack/slack_schedule_button.png)

You will be presented with the Slack schedule form. Choose public channels you want to send to. For private channels, please manually type the channel name: e.g. `#top_secret`

![](https://cdn.holistics.io/docs/data-delivery/slack/slack_schedule_form1.png)

![](https://cdn.holistics.io/docs/data-delivery/slack/slack_preview.png)

<!--![](https://cdn.holistics.io/docs-images/integrations/slack/slack-schedule-form-1.png)


![](https://cdn.holistics.io/docs-images/integrations/slack/slack-message-preview.png)-->

### Slack Schedule for Dashboard
From the Dashboard you want to set Slack Schedule, select **Export > Send to Slack**

![](https://cdn.holistics.io/docs/data-delivery/slack/send_to_slack.png)

<!--![](https://cdn.holistics.io/docs/readme/ee813fc-Screen_Shot_2020-03-04_at_4.16.42_PM.png)-->

After selecting **Channel, Frequency, Filters** and **Message**, click **Save** to submit your Slack Schedules. 

![](https://cdn.holistics.io/docs/data-delivery/slack/slack_schedule_form2.png)

<!--![](https://cdn.holistics.io/docs/readme/20a7d81-Screen_Shot_2020-03-04_at_4.53.42_PM.png)-->


## Formatting Message

Please refer to the following Slack documentation: https://api.slack.com/messaging/composing/formatting

## Report Expiration
:::info Note
The reports sent to Slack Channel gets expired after **a week**.
:::

Right now, by default, the images posted to Slack are stored in our storage. But the image may contain your sensitive data, so for security reasons,  we don't store it infinitely but will automatically expire the link after 1 week.

***Upcoming resolution***: 
We'll also support uploading the image directly to your Slack workspace, and the images will always be available (please note that there is a [File Storage Limit](https://slack.com/help/articles/115002422943-Message-file-and-app-limits-on-the-free-version-of-Slack#file-storage-limit) in Slack).

If you would love to upload the image directly to Slack, please contact support@holistics.io  and we can enable it for you.


Note that you may need to re-authorize the Slack in Holistics in order to grant the image uploading permission. Visit [Integration Settings](https://secure.holistics.io/manage/integrations) page, in the Slack Integration section, you will be prompted to authorize Slack again if the current token is outdated. Otherwise, if there is no prompt, that means the Slack token has enough permission and no further action is needed.

## Managing all Holistics Slack authorizations of your team

In order to view and manage all Holistics Slack authorizations of your team, please follow these steps:

1. Visit [Holistics on Slack App Directory](https://holistics.slack.com/apps/A8KKGBABX-holistics) 
2. Make sure you have selected the correct Slack workspace in the top-right corner
    
![Slack App Directory](https://cdn.holistics.io/docs/data-delivery/slack/slack-app-directory.png)
    
3. Go to the **Configuration** tab and manage the authorizations of your team.

![Slack App Configuration](https://cdn.holistics.io/docs/data-delivery/slack/slack-app-configuration.png)
