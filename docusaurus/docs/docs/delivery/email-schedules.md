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

## Setting Up Email Schedule

To set an email schedule for a dashboard, in the dashboard view page, click on **Export > Send to Email:**

![](https://cdn.holistics.io/product/reporting-email-schedule-setup-1-20250218-630.png)

You'll see the following form: 

![](https://cdn.holistics.io/product/reporting-email-schedule-setup-2-20250218-631.png)

- **Recipients**: Enter a list of email addresses (separated by commas).
- **Controls (optional)**: Customize dashboard controls before sending each email. You can adjust [Filters](/docs/filters/), [Period Comparison](/docs/period-comparison), and [Date Drill](/docs/interactions/date-drills.md).
    - Changes made here **will not** affect the main dashboard.
    - You can only modify **existing** controls. New controls **cannot** be created.
- **Exported Widget**: Choose to export either the entire dashboard (by selecting **All**) or specific widgets.
- **Frequency**: Set the schedule interval (e.g., every X hours, daily, weekly, monthly, etc.).
- **Attachments (optional)**: Attach dashboards as PNG, PDF, CSV, Excel (.xlsx), or Inline widgets.
- **Email Content**: You can customize the **Email Subject** and **Email Body** using HTML and dynamic variables like `{{$dashboard_title}}`, `{{$today}}`, and more. See [Dynamic Variable Support](/docs/delivery/email-schedules#data-schedule-dynamic-variables-support) for details.

## Managing Email Schedules

You can manage email schedules in two ways:

### 1. From an Individual Dashboard
- Open the dashboard and go to **Export > Manage Schedules** to view all export schedules.
    ![](https://cdn.holistics.io/product/reporting-email-schedule-manage-1-20250218-632.png)
    
- Alternatively, navigate to **Settings > Data Schedules**:
    ![](https://cdn.holistics.io/product/reporting-email-schedule-manage-2-20250218-633.png)

Here you can:
- Click **Send All** to immediately send all scheduled emails.
- Click **New Schedule** to create a new email schedule.

### 2. From the Global Schedules Management Page

Click on the **Tools** icon (🔧) > **Schedules** > **Email Schedules** tab:
![](https://cdn.holistics.io/product/reporting-email-schedule-manage-3-20250218-634.png)

From here, you can: 
- Click the **More Options** (`⋮`) icon next to an email schedule and select Send/Edit/Delete to manage this schedule.
- Go to **Job History** to view past email deliveries.

## Data Schedule: Dynamic Variables Support
You can use the following variables to personalize your scheduled Email and Slack messages:

<div class="table-condensed" />

<table>
  <thead>
    <tr>
      <th>Variables</th>
      <th>Description</th>
      <th>Email Subject</th>
      <th>Email Body</th>
      <th>Slack</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>&#123;&#123;$dashboard_title&#125;&#125;</td>
      <td>Insert the dashboard title</td>
      <td>✅ Available</td>
      <td>✅</td>
      <td>✅</td>
    </tr>
    <tr>
      <td>&#123;&#123;$dashboard_url&#125;&#125;</td>
      <td>Include a link to the dashboard (accessible only to users with the right permissions)</td>
      <td>❌ Not available</td>
      <td>✅</td>
      <td>✅</td>
    </tr>
    <tr>
      <td>&#123;&#123;$dashboard_controls&#125;&#125;</td>
      <td>List the applied dashboard controls</td>
      <td>❌</td>
      <td>✅</td>
      <td>✅</td>
    </tr>
    <tr>
      <td>&#123;&#123;$today&#125;&#125;</td>
      <td>Display the date the schedule is sent.<br/>Example: Sales report for &#123;&#123;$today&#125;&#125; → Sales report for 2024-02-18 Tue.</td>
      <td>✅</td>
      <td>✅</td>
      <td>✅</td>
    </tr>
    <tr>
      <td>&#123;&#123;$yesterday&#125;&#125;</td>
      <td>Display the previous day's date</td>
      <td>✅</td>
      <td>✅</td>
      <td>✅</td>
    </tr>
    <tr>
      <td>&#123;&#123;$this_month&#125;&#125;</td>
      <td>Display the current month</td>
      <td>✅</td>
      <td>✅</td>
      <td>✅</td>
    </tr>
    <tr>
      <td>&#123;&#123;$last_month&#125;&#125;</td>
      <td>Display the previous month</td>
      <td>✅</td>
      <td>✅</td>
      <td>✅</td>
    </tr>
  </tbody>
</table>

## Setting Sender Name

We allow customizing the sender name of these scheduled emails. You can find this in **[Admin Settings](docs/settings.md#email-schedule-settings)**.
