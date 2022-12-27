---
title: "Email Schedules"
sidebar_label: "Push to Emails"
---

:::tip Knowledge Checkpoint
We think it would be best if you have a clear understanding of these concepts before reading this documentation:
- [Holistics Dashboard concept](../dashboard-intro)
:::

Email Schedules allow admins/analysts to schedule a report/dashboard to be sent to a group of recipients via email. The feature can apply to multiple use cases such as:
* **Daily summary metrics** email to send to management team every morning.
* **Weekly export of data via email to multiple external partners** outside of your company (with each partner only see their own data).
* **Email alert** so you get email notification when something wrong happens.

![](https://cdn.holistics.io/landing/features/email-schedules/email-schedule.gif)

## Managing Email Schedules

You can manage email schedules 2 ways:

* **Individual Dashboard:** In the dashboard view page, click on **Export > Schedule Exports** <span class="material-icons">date_range</span>. This includes all types of export schedules. 
<!-- ![](https://cdn.holistics.io/docs/delivery/export-email-schedule.png) -->
![](https://cdn.holistics.io/docs/delivery/export-2.jpg)
You can also go to **Dashboard Preferences > Schedules** then select **Send All** to immediately send all email schedules, or **New Schedule** to create new email schedule.
![](https://cdn.holistics.io/docs/delivery/export1-2.png)


* **All Email Schedules:** Click on the **Tools icon** <span class="material-icons">build</span>
 ** > Schedules**. Then select **Email Schedules** <span class="material-icons">email</span> tab. <br></br>
 To manage invidual schedule, click on the <span class="material-icons">more_horiz</span> icon in the corresponding email schedule. Select **Job History** to see past email schedules and **Manage Recipients** to see recipients to add / remove recipients accross all email schedules.

    ![](https://cdn.holistics.io/docs/delivery/export1-3.png)



## Setting Up Email Schedule

To setup email schedule for a dashboard, in the dashboard view page, click on **Export > Schedule Export**


<!-- ![](https://cdn.holistics.io/docs/readme/2741f7f-Screen_Shot_2020-03-04_at_3.54.32_PM.png) -->
<!-- ![](https://cdn.holistics.io/docs/delivery/export-3.png) -->

![](https://cdn.holistics.io/docs/delivery/export-2.jpg)

You'll see the following form: 

![](https://cdn.holistics.io/docs/delivery/form-1.png)


In order to set up your email schedule, you need fulfill these following information:

* **Recipients:** List of email addresses (separated by commas ,)
* **Exported Widget:** Click on the drop-down box, and choose specific widgets that you want to export or choose **All** to export the whole dashboard.
* **Frequency:** Select your scheduling frequency here (every X hours, daily, weekly, monthly, etc)
* **Attachments:** You can attach your dashboards as PNG/PDF/CSV/Excel (.xlsx)/Inline widgets.
* **Filters:** You can modify the filter conditions prior to sending out each email. You can only modify filters that have been created for the dashboard. Modifying the filter conditions will not affect the main dashboard.
* **Customize Email Content:** Edit Email Subject and Email Body. If you leave the subject blank, we will use the title of dashboard as default. You can use 2 dynamic variables: `{{$today}}`, `{{$yesterday}}`. Refer to [Dynamic Variable Support](#dynamic-variables-support) for more information.
* **Advanced Settings:**
    * **Include link to Dashboard:** By checking this box, you can include link to Dashboard in your email as well. Do note that only users with a Holistics user account and have access to the dashboard itself will be able to access the link.
    * **Show dashboard filters:** You can show/hide the filter values of the email schedule in the email's body.

:::info **Note**

* It's likely that the email will not arrive at the exact timing scheduled, this is because they need to wait for the query to execute.
* We use a reliable third party email service to deliver email. If for some reason when sending the email we cannot reach the 3rd-party service, we retry up to 3 times before raising error.
* Even if the reports have cached data, email schedules will bypass the cache and re-execute the queries. This is to ensure it'll get the most up-to-date data.
:::

:::info **Note**

* If you plan to send monthly reports at the end of each month (i.e. 30th or 31st of every month), the email schedule will not trigger on months without that date (e.g. email scheduled for the 31st of each month will never send in February)
* We instead recommend that you send such reports on the 1st of each month and set the date filter to `last month begin to last month end`.
:::

<!-- ## Setting Up Preferred Timezone

For a more intuitive scheduling experience, you can set your time zone preference by going to the user menu on the top right and click on **My Account**. Choose your preferred timezone from "Time Zone" panel and click on "Select" button.


![](https://cdn.holistics.io/docs/readme/fa254e2-my_account.png)

> Note: this is your personal timezone and is meant for displaying purpose -->

## Dynamic Variables Support

We support 2 variables `{{$today}}`, `{{$yesterday}}` that you can pass in the email body and subject. This helps you easily keep track the date the email is sent.

**Example:** A subject like this **Sales report for {{$today}}** will become **Sales report for 2018-05-8 Tue** when it is sent


## Setting Sender Name & Email Address

We allow customizing sender name and address of these scheduled email. You can find this in [*Admin Settings*](docs/settings.md#email-schedule-settings). 
 
## Failure Notification

If for some reason, the email schedule fails to run and deliver, the schedule owner and the report/dashboard owner will be notified via email on the failure.


![](https://cdn.holistics.io/docs/readme/223f807-failure-email-notif.png)

If you want to add your Data team or other teams' mailing list to the group, you can set the *Email Failure Recipients List* option (in Admin Settings)

![](http://cdn.holistics.io/docs/email-schedules/failure-recipients.png)

:::info Note
Email Schedule always runs a fresh query and uses updated data from the user's database (does not fetch cached data).
:::

***Tips:***

Sharing from Holistics' experience, you could use a non-personal email (an email group) to receive those notification failures.
This would prevent overwhelming a personal email, plus, multiple people can log in to that email group to help handle these failures (instead of a single person).
