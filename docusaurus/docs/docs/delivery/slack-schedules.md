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

## How to Setup

### Configuring Slack Integration

To manage your Slack connections, please visit [Integrations Page](https://secure.holistics.io/manage/integrations)

<img alt="Slack Integration" title="" src="https://cdn.holistics.io/docs/data-delivery/slack/integration_page.png" width="2000" height="939" />

Just Click **Connect to Slack** and you will be redirected to the Slack authorization page and asked for a Slack team you want to send to. This authorization process is required for any user since Holistics can only post to Slack channels to which the user has access.

<img alt="Slack authorization" title="" src="https://cdn.holistics.io/docs/data-delivery/slack/slack_authorization.png" width="408" height="489" />

<!--<img alt="" title="" src="https://cdn.holistics.io/docs-images/integrations/slack/slack-schedule-button.png" width="190" height="124" />-->

<!--<img alt="" title="" src="https://cdn.holistics.io/docs-images/integrations/slack/slack-authorization.png" width="444" height="580" />-->


### Selecting Team
The first authorization with Slack requires an **admin role**. This authorization determines the Slack team connecting to the Holistics tenant. A Holistics tenant can connect to only 1 Slack team at a time.

<img alt="Chose Slack team" title="" src="https://cdn.holistics.io/docs/data-delivery/slack/slack_team.png" width="204" height="132" />

<!--<img alt="" title="" src="https://cdn.holistics.io/docs-images/integrations/slack/slack-team.png" width="209" height="50" />-->


To change your Slack team or disable Slack integration please visit: [Integration Settings](https://secure.holistics.io/manage/integrations)

### Slack Schedule for Report

This feature allows scheduling reports and sending the results to the Slack channel.

From the Report you want to set Slack Schedule, select **Schedules > New Slack Schedules**

<img alt="" title="" src="https://cdn.holistics.io/docs/data-delivery/slack/slack_schedule_button.png" width="1353" height="610" />

You will be presented with the Slack schedule form. Choose the public channels you want to send to. For private channels, please manually type the channel name: e.g. `#top_secret`

<img alt="" title="" src="https://cdn.holistics.io/docs/data-delivery/slack/slack_schedule_form1.png" width="891" height="538" />

<img alt="" title="" src="https://cdn.holistics.io/docs/data-delivery/slack/slack_preview.png" width="480" height="361" />

<!--<img alt="" title="" src="https://cdn.holistics.io/docs-images/integrations/slack/slack-schedule-form-1.png" width="595" height="580" />


<img alt="" title="" src="https://cdn.holistics.io/docs-images/integrations/slack/slack-message-preview.png" width="532" height="480" />-->

### Slack Schedule for Dashboard
From the Dashboard you want to set Slack Schedule, select **Export > Send to Slack**

<img alt="" title="" src="https://cdn.holistics.io/docs/data-delivery/slack/send_to_slack.png" width="1351" height="654" />

<!--<img alt="" title="" src="https://cdn.holistics.io/docs/readme/ee813fc-Screen_Shot_2020-03-04_at_4.16.42_PM.png" width="1060" height="620" />-->

After selecting **Channel, Frequency, Filters** and **Message**, click **Save** to submit your Slack Schedules. 

<img alt="" title="" src="https://cdn.holistics.io/docs/data-delivery/slack/slack_schedule_form2.png" width="476" height="597" />

<!--<img alt="" title="" src="https://cdn.holistics.io/docs/readme/20a7d81-Screen_Shot_2020-03-04_at_4.53.42_PM.png" width="600" height="630" />-->


## Formatting Message

Please refer to the following Slack documentation: https://api.slack.com/messaging/composing/formatting

## Report Expiration
:::info Note
The reports sent to Slack Channel expired after **a week**.
:::

Right now, by default, the images posted to Slack are stored in our storage. But the image may contain your sensitive data, so for security reasons,  we don't store it infinitely but will automatically expire the link after 1 week.

***Upcoming resolution***: 
We'll also support uploading the image directly to your Slack workspace, and the images will always be available (please note that there is a [File Storage Limit](https://slack.com/help/articles/115002422943-Message-file-and-app-limits-on-the-free-version-of-Slack#file-storage-limit) in Slack).

If you would love to upload the image directly to Slack, please contact support@holistics.io  and we can enable it for you.


Note that you may need to re-authorize the Slack in Holistics in order to grant the image uploading permission. Visit the [Integration Settings](https://secure.holistics.io/manage/integrations) page, in the Slack Integration section, you will be prompted to authorize Slack again if the current token is outdated. Otherwise, if there is no prompt, that means the Slack token has enough permission and no further action is needed.

## Managing all Holistics Slack authorizations of your team

To view and manage all Holistics Slack authorizations of your team, please follow these steps:

1. Visit [Holistics on Slack App Directory](https://holistics.slack.com/apps/A8KKGBABX-holistics) 
2. Make sure you have selected the correct Slack workspace in the top-right corner
    
<img alt="Slack App Directory" title="" src="https://cdn.holistics.io/docs/data-delivery/slack/slack-app-directory.png" width="1500" height="581" />
    
3. Go to the **Configuration** tab and manage the authorizations of your team.

<img alt="Slack App Configuration" title="" src="https://cdn.holistics.io/docs/data-delivery/slack/slack-app-configuration.png" width="1033" height="1216" />
