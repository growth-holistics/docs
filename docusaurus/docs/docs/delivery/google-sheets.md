---
title: "Export Reports to Google Sheets"
sidebar_label: "Push to Google Sheets"
description: "Google Sheets Schedules allow you to automatically export data from a report/chart widget to a Google spreadsheet."
---

Google Sheets Schedules allow you to automatically export data from a report/chart widget to a Google spreadsheet.

This is useful when you want to push raw data from your database into Google Sheets, so that you can perform further reporting calculation within Google Sheets itself.

<video src="https://cdn.holistics.io/docs/data-delivery/google-export-demo.mp4" width="100%" autoplay="autoplay" muted loop controls>
  Sorry, your browser doesn't support embedded videos, 
  but don't worry, you can <a href="https://cdn.holistics.io/docs/data-delivery/google-export-demo.mp4">download it</a>
  and watch it with your favorite video player!
</video>

## Data Freshness
Google Sheets Schedule always uses **updated data** from the user's database. It **does not** fetch data from our cache.



## How to Setup
### 1. Create a scheduled Google Spreadsheet export

In the dashboard view page, click on **Export > <span class="material-icons">date_range</span> Schedule Export** and select **Google Spreadsheet** under **Destination**.

![](https://cdn.holistics.io/docs/data-delivery/step1.png)

:::info Note
You can schedule an export only if you have a default role of **Admin** or **Analyst**. For more information about default roles, see [Permission System](https://docs.holistics.io/docs/permission-system).
:::

### 2. Authorizing Holistics to Export to your Google Account

The **first time** you schedule an export to Google Sheets, you will be prompted to authorize Holistics to get access to your Google Drive. The credential token is kept to keep the schedule running recurringly. 

- Under **Spreadsheet**, click **Choose File.** The pop-up will show to ask you to authorize.
- Select your **Google account** and click on **Allow** to grant permission for Holistics.

![](https://cdn.holistics.io/docs/delivery/export-ggs/step2.png)

:::info Note
Make sure that the account you use in the login popup is the account that you logged into in the Google Chrome browser.
:::

### 3. Configure Schedule Export options

When scheduling a Google Sheet export you will be presented with this dialog.

<img src="https://cdn.holistics.io/docs/data-delivery/step3.png"  width="610" height="400"   style={{ display: 'block', margin: "0 auto" }} />

<br/>
Let’s fill in the required information for your Schedule Export.
<br/>
<br/>

**1. Spreadsheet**: Select a spreadsheet to which you want to export data.

**2. Exported widget**: Select the widget(s) and the worksheet page(s) that you want to export your widget to the spreadsheet. Please note that **we support exporting multiple widgets** in the same data delivery, and **each widget must have its own worksheet page**.

**3. Frequency**: Either choose a specific time of the day or an interval such as *"Every 6 hours"*

**4. Filter**: Set the filter values for the report.

Finally, click **Save** and you have scheduled an export of data from Holistics to Google Sheets.

## Edit/Delete/Pause/Run your Schedule

You can open an existing scheduled report for editing/deleting by these steps:

1. Open Schedules modal: **Export** → **Manage Schedules**
2. Click the <span class="material-icons">more_horiz</span>**>**  to the right of the schedule you would like to make changes and choose one of 4 options:
    - **Run Schedule**: send a scheduled report immediately.
    - **Pause**: disable a scheduled report.
    - **Edit**
    - **Delete**
    
![](https://cdn.holistics.io/docs/delivery/export-ggs/step4.png)
    
3. Make your desired changes and **Save**.

## Caveats

- The maximum number of records that are pushed to Google Sheet is 15,000 per execution. This is a limit imposed to prevent timeout and over-exceeding quota on Google Sheets API.
- At the moment, only the underlying data behind the charts/widgets will be exported. No charts or pivot tables will be exported.

## FAQs

### Will the entire Google Spreadsheet document (with multiple sheets) be overridden?

No. Each schedule will export data from a single chart widget into a single sheet in your spreadsheet document. The other sheets will remain intact.
### How can I export more than 15000 rows on Google Sheet Export?

- You can split your report result into smaller results using a filter. Then create multiple Google Sheet exports for each page.
- Otherwise, please contact us via [support@holistics.io](mailto:support@holistics.io) for raising the Google sheet export limit for your Holistics account.
    
    Kindly specify the new limit you would like to have, and kindly note that higher limits might negatively affect the performance and reliability of the exporting. But we can still adjust later if there is any issue.
    

### I face “Google Authentication Permission Error”, what should I do?

If you encounter any permission issues (For example: `forbidden: the caller does not have permission` error which means you do not have permission to access to the google spreadsheet,  `The API developer key is invalid` error or the OAuth flow fails with a `400 error` stating the request is malformed and shouldn't be retried), please simply open the [**Edit**](#editdeletepauserun-your-schedule) schedule dialog and click **refresh the token.**
![](https://cdn.holistics.io/docs/delivery/export-ggs/faq.gif)

:::info Note
- You only need to refresh the token one time for all schedules are created by one account.

- Make sure that your browser is ***allowing third-party cookies***. If you are using Chrome, you should be able to find the settings under chrome://settings/cookies.
:::

### Can other Holistics' users use my Google authentication credentials?

We link the Google credential token only to your Holistics account and will not share the token with anyone. It means if your colleagues also have a Holistics account, they will not reuse your token but instead, they will need to go through the process of generating their own token.
