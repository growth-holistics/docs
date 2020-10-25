---
title: "Slack Schedules"
id: slack-schedules
---
Enabling Slack integration to deliver reports data to your Slack team. This helps your team keeps in touch with latest data change as well as starts discussing data questions instantly from Slack
[block:html]
{
  "html": "<video src=\"https://holistics-cdn.s3.amazonaws.com/docs/integration/slack/slack_schedule_no_voice.mp4\" width=\"100%\" autoplay loop controls>\n  Sorry, your browser doesn't support embedded videos, \n  but don't worry, you can <a href=\"http://cdn.holistics.io/report-annotation.mov\">download it</a>\n  and watch it with your favorite video player!\n</video>"
}
[/block]

[block:api-header]
{
  "title": "Setup"
}
[/block]
Start using this feature by clicking on the **Schedule to Slack** button at any report page.

<p class="image-wrapper text-center">
  <img src="https://cdn.holistics.io/docs-images/integrations/slack/slack-schedule-button.png">
</p>


You will be redirected to Slack authorization page and asked for a Slack team you want to send to. This authorization process is required for any user since Holistics can only post to Slack channels which user has access to.

<p class="image-wrapper text-center">
  <img src="https://cdn.holistics.io/docs-images/integrations/slack/slack-authorization.png" style="max-height: 400px; width: auto;"
</p>


## Selecting Team
The first authorization with Slack requires an **admin role**. This authorization determines the Slack team connecting to the Holistics tenant. A Holistics tenant can connect to only 1 Slack team at a time.

<p class="image-wrapper text-center">
  <img src="https://cdn.holistics.io/docs-images/integrations/slack/slack-team.png"> 
</p>

To change your Slack team or disable Slack integration please visit: <a href="https://secure.holistics.io/manage/integrations" target="_blank">Integrations Settings</a>

## Scheduling Report To Post To Slack

This feature allows scheduling reports and sending the result to Slack channel.

From the Slack schedule form, you can choose public channels you want to send to. For private channels, please manually type the channel name: e.g. `#top_secret`

<p class="image-wrapper text-center">
  <img src="https://cdn.holistics.io/docs-images/integrations/slack/slack-schedule-form-1.png" style="max-height: 500px; width: auto;"> 
</p>

<p class="image-wrapper text-center">
  <img src="https://cdn.holistics.io/docs-images/integrations/slack/slack-message-preview.png" style="max-height: 400px; width: auto;"> 
</p>

##Slack Schedule for Dashboard
You can now schedule a whole Dashboard to send to your Slack channel.
From the Dashboard you want to set Slack Schedule, select Schedules > Add Slack Schedules 
[block:image]
{
  "images": [
    {
      "image": [
        "https://files.readme.io/ee813fc-Screen_Shot_2020-03-04_at_4.16.42_PM.png",
        "Screen Shot 2020-03-04 at 4.16.42 PM.png",
        1060,
        620,
        "#f6f9f9"
      ],
      "caption": "Slack Schedules"
    }
  ]
}
[/block]
After selecting Channel, Schedule time, Filters and Message, click Submit to save your Slack Schedules.  
[block:image]
{
  "images": [
    {
      "image": [
        "https://files.readme.io/20a7d81-Screen_Shot_2020-03-04_at_4.53.42_PM.png",
        "Screen Shot 2020-03-04 at 4.53.42 PM.png",
        600,
        630,
        "#f9fafa"
      ]
    }
  ]
}
[/block]

[block:api-header]
{
  "title": "Formatting Message"
}
[/block]
Please refer to the following Slack doumentation: https://api.slack.com/messaging/composing/formatting
[block:callout]
{
  "type": "info",
  "title": "Note",
  "body": "Slack Schedule always uses updated data from the user's database (does not fetch data from our cache)."
}
[/block]
