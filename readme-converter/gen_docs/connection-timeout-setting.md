---
title: "Connection Timeout Setting"
id: connection-timeout-setting
---
# Query Timeout

Sometimes your query takes too much time and resource. With this setting, you can set up a timeout limit to abort any query that runs for more than a specified number of milliseconds.

Open the data source setting and enter the limit time in milliseconds:
[block:image]
{
  "images": [
    {
      "image": [
        "https://files.readme.io/3ab7f76-5752cb7-QueryTimeout.png",
        "5752cb7-QueryTimeout.png",
        590,
        749,
        "#f8f9f9"
      ]
    }
  ]
}
[/block]
# How It Works

When your query reaches the timeout limit, an error will be raised, and depend on your database the message will be:

- In **PostgreSQL**: `ERROR: canceling statement due to statement timeout`
- In **RedShift**: `ERROR: Query canceled on user's request`

Currently, this feature is only available for **PostgreSQL** and **RedShift**.

[block:html]
{
  "html": "<video src=\"https://holistics-cdn.s3.amazonaws.com/docs/release_note_clips/query_timeout.mov\" width=\"100%\" loop controls>\n  Sorry, your browser doesn't support embedded videos,\n  but don't worry, you can <a href=\"https://holistics-cdn.s3.amazonaws.com/docs/release_note_clips/query_timeout.mov\">download it</a>\n  and watch it with your favorite video player!\n</video>"
}
[/block]
