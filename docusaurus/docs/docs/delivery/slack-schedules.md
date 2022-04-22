---
title: "Export Reports to Slack"
sidebar_label: "Push to Slack"

---

Enabling Slack integration to deliver reports data to your Slack team. This helps your team keeps in touch with latest data change as well as starts discussing data questions instantly from Slack

<figure class='video-container'>
  <video src="https://cdn.holistics.io/docs/integration/slack/slack_schedule_no_voice.mp4" width="100%" autoplay="autoplay" muted loop controls>
    Sorry, your browser doesn't support embedded videos, 
    but don't worry, you can <a href="http://cdn.holistics.io/report-annotation.mov">download it</a>
    and watch it with your favorite video player!
  </video>
</figure>

## Setup

Start using this feature by clicking on the **Schedule to Slack** button at any report page.

![](https://cdn.holistics.io/docs-images/integrations/slack/slack-schedule-button.png)


You will be redirected to Slack authorization page and asked for a Slack team you want to send to. This authorization process is required for any user since Holistics can only post to Slack channels which user has access to.

![](https://cdn.holistics.io/docs-images/integrations/slack/slack-authorization.png)


## Selecting Team
The first authorization with Slack requires an **admin role**. This authorization determines the Slack team connecting to the Holistics tenant. A Holistics tenant can connect to only 1 Slack team at a time.

![](https://cdn.holistics.io/docs-images/integrations/slack/slack-team.png)


To change your Slack team or disable Slack integration please visit: [Integration Settings](https://secure.holistics.io/manage/integrations)

## Scheduling Report To Post To Slack

This feature allows scheduling reports and sending the result to Slack channel.

From the Slack schedule form, you can choose public channels you want to send to. For private channels, please manually type the channel name: e.g. `#top_secret`

![](https://cdn.holistics.io/docs-images/integrations/slack/slack-schedule-form-1.png)


![](https://cdn.holistics.io/docs-images/integrations/slack/slack-message-preview.png)

## Slack Schedule for Dashboard
You can now schedule a whole Dashboard to send to your Slack channel.
From the Dashboard you want to set Slack Schedule, select Schedules > Add Slack Schedules 

![](https://cdn.holistics.io/docs/readme/ee813fc-Screen_Shot_2020-03-04_at_4.16.42_PM.png)

After selecting Channel, Schedule time, Filters and Message, click Submit to save your Slack Schedules.  

![](https://cdn.holistics.io/docs/readme/20a7d81-Screen_Shot_2020-03-04_at_4.53.42_PM.png)


## Formatting Message

Please refer to the following Slack documentation: https://api.slack.com/messaging/composing/formatting
:::info Note
Slack Schedule always uses updated data from the user's database (does not fetch data from our cache).
:::

