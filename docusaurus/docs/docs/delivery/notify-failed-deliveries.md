---
title: "Notify Delivery Failures"
description: "Stay informed of any delivery failures, and get notified along with your team."
---

If for some reason, data schedule or data alert fails to run and deliver, the system will notify the following users via email by default:
- The schedule/alert creator
- The dashboard/report creator

<img alt="Example of a delivery failure notification email" title="" src="https://media.holistics.io/f3667ddb-failure-email-noti.png" />

## Configure additional failure recipients

You can also configure **additional** recipients to receive failure notifications besides the default recipients. 

### Per schedule

You can specify a **Failure Recipient Email** list for a specific schedule or alert, separated by commas.

<img alt="" title="" src="https://media.holistics.io/81d69e0a-schedule-failure-recipients.png" />

### Global

If you want to add your Data team or other teams' mailing list to receive notifications for **all** delivery failures, you can set the **Email Failure Recipients List** option in your workspace's **Admin Settings → Data Delivery Settings**.

<img alt="" title="" src="https://media.holistics.io/0f9d0161-data-delivery-settings.png"/>

:::info Note
Email Schedule always runs a fresh query and uses updated data from the user's database (does not fetch cached data).
:::

:::tip
From our experience, you could use an email group (non-personal email) to receive those notification failures.
This not only prevents overwhelming a personal email, but also allows multiple people to receive the notifications (instead of a single person).
:::