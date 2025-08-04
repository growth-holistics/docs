---
title: "Export & Sharing Data"
description: "Learn how to export and share data of Holistics dashboards with ease"
---
At times, you may come across important information that you would like to share with others or present at a meeting. Holistics offers various options to help you export and send scheduled reports and dashboards seamlessly:
* Download as a local file
* Export to Email / Slack / Google Sheet / SFTP
* Scheduled delivery

<table style={{ fontSize: '90%' }}>
  <thead>
    <tr>
      <th></th>
      <th>Delivery options</th>
      <th>Destination options</th>
      <th>Supported file formats</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <th scope="row">Exploration</th>
      <td>Export</td>
      <td>Local</td>
      <td>Excel, CSV</td>
    </tr>
    <tr>
      <th scope="row">Report widget</th>
      <td>Export</td>
      <td>Local, Email, Slack, Google Sheet, SFTP</td>
      <td>PDF, PNG, Excel, CSV</td>
    </tr>
    <tr>
      <th scope="row">Report widget (scheduled)</th>
      <td>Scheduled delivery</td>
      <td>Email, Slack, Google Sheet, SFTP</td>
      <td>PDF, PNG, Excel, CSV</td>
    </tr>
    <tr>
      <th scope="row">Dashboard</th>
      <td>Export</td>
      <td>Local, Email, Slack</td>
      <td>PDF, PNG, Excel, CSV</td>
    </tr>
    <tr>
      <th scope="row">Dashboard (scheduled)</th>
      <td>Scheduled delivery</td>
      <td>Email, Slack, Google Sheet, SFTP</td>
      <td>PDF, PNG, Excel, CSV</td>
    </tr>
  </tbody>
</table>

## Data Freshness
When exporting, Holistics will use **cached** dashboard data when available.

While Scheduled delivery always uses **updated data** from the user's database. It **does not** fetch data from our cache.

## Export to a Local File

You can save your dashboard as a **PDF** or **PNG** file

![Adhoc Export Data](https://cdn.holistics.io/docs/data-delivery/export-screen.png)

## Export to Email / Slack / Google Sheets / SFTP

Besides downloading the dashboard as a local file, you can also have them delivered to your colleagues or clients via **Email, Slack, Google Sheets, or SFTP**.

After configuring the required fields, click **Send** to export data to your preferred channels.

<VideoPlayer src="https://cdn.holistics.io/docs/data-delivery/export-email.mp4" />

For more information, check out sharing destinations:
* [Send to Email](/docs/delivery/email-schedules)
* [Send to Slack](/docs/delivery/slack-schedules)
* [Send to Google Sheets](/docs/delivery/google-sheets)
* [Send to SFTP](/docs/delivery/sftp-schedules)

## Scheduled Delivery
Scheduled deliveries can also be set up to automatically send reports or dashboards to specified recipients via **Email, Slack, Google Sheets, or SFTP**.
![Schedule Export](https://cdn.holistics.io/docs/data-delivery/schedule-export.png)

### Edit/Delete/Pause/Run your Schedule

You can open an existing scheduled report for editing or deleting by following these steps:

1. Open Schedules modal: **Export** → **Manage Schedules**
2. Click the <span class="material-icons">more_horiz</span> icon to the right of the schedule you would like to make changes to and select one of four options:
    - **Run Schedule**: send a scheduled report immediately.
    - **Pause**: disable a scheduled report.
    - **Edit**
    - **Delete**

<img alt="" title="" src="https://cdn.holistics.io/docs/data-delivery/edit-schedule.png" width="1389" height="866" />

3. Make your desired changes and click **Save**.


## Disable Data Download

We understand that data security is always a top-priority concern, especially for large organizations. 

Since the Disable Data Download feature is available in our **Security Compliance Suite (SCS)** and **Enterprise** plans, please contact us at [support@holistics.io](mailto:support@holistics.io) to implement this.

## Row limits on export operations

Please refer to the [Row Limits](/docs/admin/default-configurations#row-limits) to know the maximum number of rows you can export.
