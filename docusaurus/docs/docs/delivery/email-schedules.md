---
title: "Email Schedules"
sidebar_label: "Send to Email"
description: "Send regular email reports to your customers/users via Holistics BI"
---

Email Schedules allow admins/analysts to schedule a report/dashboard to be sent to a group of recipients via email. The feature can apply to multiple use cases such as:
* **Daily summary metrics** email to send to the management team every morning.
* **Weekly export of data via email to multiple external partners** outside of your company (with each partner only seeing their data).
* **Email alert** so you get an email notification when something wrong happens.

<img alt="" title="" src="https://cdn.holistics.io/landing/features/email-schedules/email-schedule.gif" width="1024" height="1299" />

## Data Freshness
Email Schedule always uses **updated data** from the user's database and bypasses cached data to ensure the most up-to-date data. It **does not** fetch data from our cache.

## Delivery Timing

### Email Delivery
* Email schedules may not arrive at the exact scheduled timing due to query execution time, but we use a reliable third-party email service to deliver email. If for some reason when sending the email we cannot reach the 3rd-party service, we retry up to 3 times before raising an error.

### Monthly Reports
* If you plan to send monthly reports at the end of each month (i.e. 30th or 31st of every month), the email schedule will not trigger on months without that date (e.g. email scheduled for the 31st of each month will never send in February)
* We instead recommend that you send such reports on the 1st of each month and set the date filter to `last month begin to last month end`.
## Managing Email Schedules

You can manage email schedules in 2 ways:

* **Individual Dashboard:** In the dashboard view page, click on **Export > Schedule Exports** <span class="material-icons">date_range</span>. This includes all types of export schedules.
<!-- <img alt="" title="" src="https://cdn.holistics.io/docs/delivery/export-email-schedule.png" width="1601" height="751" /> -->
<img alt="" title="" src="https://cdn.holistics.io/docs/delivery/export-2.jpg" width="2122" height="1132" />
You can also go to **Dashboard Preferences > Schedules** and then select **Send All** to immediately send all email schedules, or **New Schedule** to create a new email schedule.
<img alt="" title="" src="https://cdn.holistics.io/docs/delivery/export1-2.png" width="1583" height="743" />


* **All Dashboard Schedules:** Click on the **Tools icon** <span class="material-icons">build</span>
 ** > Schedules**. Then select **Email Schedules** <span class="material-icons">email</span> tab. <br></br>
 To manage individual schedules, click on the <span class="material-icons">more_horiz</span> icon in the corresponding email schedule. Select **Job History** to see past email schedules and **Manage Recipients** to see recipients to add/remove recipients across all email schedules.

    <img alt="" title="" src="https://cdn.holistics.io/docs/delivery/export1-3.png" width="1000" height="492" />



## Setting Up Email Schedule

To set an email schedule for a dashboard, in the dashboard view page, click on **Export > Schedule Export**


<!-- <img alt="" title="" src="https://cdn.holistics.io/docs/readme/2741f7f-Screen_Shot_2020-03-04_at_3.54.32_PM.png" width="1056" height="618" /> -->
<!-- <img alt="" title="" src="https://cdn.holistics.io/docs/delivery/export-3.png" width="1391" height="628" /> -->

<img alt="" title="" src="https://cdn.holistics.io/docs/delivery/export-2.jpg" width="2122" height="1132" />

You'll see the following form:

<img alt="" title="" src="https://cdn.holistics.io/docs/delivery/form-1.png" width="744" height="985" />

### Required Information

To set up your email schedule, you need to fulfill the following information:

* **Recipients:** List of email addresses (separated by commas)
* **Exported Widget:** Click on the drop-down box, and choose specific widgets that you want to export, or choose **All** to export the whole dashboard.
* **Frequency:** Select your scheduling frequency here (every X hours, daily, weekly, monthly, etc)
* **Attachments:** You can attach your dashboards as PNG/PDF/CSV/Excel (.xlsx)/Inline widgets.
* **Filters:** You can modify the filter conditions before sending out each email. You can only modify filters that have been created for the dashboard. Modifying the filter conditions will not affect the main dashboard.
* **Customize Email Content:** Edit Email Subject and Email Body. If you leave the subject blank, we will use the title of the dashboard as default. You can use 2 dynamic variables: `{{$today}}`, and `{{$yesterday}}`. Refer to [Dynamic Variable Support](#dynamic-variables-support) for more information.
* **Advanced Settings:**
    * **Include a link to Dashboard:** By checking this box, you can include a link to Dashboard in your email as well. Do note that only users with a Holistics user account and who have access to the dashboard itself will be able to access the link.
    * **Show dashboard filters:** You can show/hide the filter values of the email schedule in the email's body.

<!-- ## Setting Up Preferred Timezone

For a more intuitive scheduling experience, you can set your time zone preference by going to the user menu on the top right and clicking on **My Account**. Choose your preferred timezone from the "Time Zone" panel and click on the "Select" button.


<img alt="" title="" src="https://cdn.holistics.io/docs/readme/fa254e2-my_account.png" width="503" height="365" />

> Note: this is your timezone and is meant for displaying purposes -->

## Dynamic Variables Support

We support 2 variables `{{$today}}`, and `{{$yesterday}}` that you can pass in the email body and subject. This helps you easily keep track of the date the email is sent.

**Example:** A subject like this **Sales report for {{$today}}** will become **Sales report for 2018-05-8 Tue** when it is sent


## Setting Sender Name

We allow customizing the sender name of these scheduled emails. You can find this in [*Admin Settings*](docs/settings.md#email-schedule-settings).
