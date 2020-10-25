---
title: "BigQuery Setup"
id: bigquery-setup
---
# Connecting Holistics to BigQuery  

This document shows steps to set up a new BigQuery data source for use with Holistics' reporting and adhoc query features. Following the steps below to set up Google BigQuery data source.

## Standard SQL queries
[block:image]
{
  "images": [
    {
      "image": [
        "https://files.readme.io/aa9b08e-bigquery-syntax.PNG",
        "bigquery-syntax.PNG",
        532,
        92,
        "#f0f2f5"
      ],
      "caption": "Please also note that when writing SQL for BigQuery, the query needs to indicate in the first line that it is using **#standardsql**."
    }
  ]
}
[/block]
## Step 1: Create Google service account
[block:image]
{
  "images": [
    {
      "image": [
        "https://files.readme.io/417fa95-service_account.png",
        "service_account.png",
        1296,
        816,
        "#f1f2f4"
      ]
    }
  ]
}
[/block]
* Go to <a href="https://console.developers.google.com/iam-admin/serviceaccounts" target="_blank">Google console's service account page</a>
* Create a new service account by clicking on the **CREATE SERVICE ACCOUNT** button.
[block:image]
{
  "images": [
    {
      "image": [
        "https://files.readme.io/134fda8-Screen_Shot_2018-11-14_at_2.46.04_PM.png",
        "Screen Shot 2018-11-14 at 2.46.04 PM.png",
        1622,
        200,
        "#f2f2f3"
      ]
    }
  ]
}
[/block]
Fill up the form through each step
[block:image]
{
  "images": [
    {
      "image": [
        "https://files.readme.io/d672a61-Screen_Shot_2018-11-14_at_2.47.46_PM.png",
        "Screen Shot 2018-11-14 at 2.47.46 PM.png",
        2130,
        954,
        "#f9f9fa"
      ]
    }
  ]
}
[/block]
* For service account permissions in **step 2**, grant the required access to BigQuery. A BigQuery Admin role would have the required privileges.

[block:image]
{
  "images": [
    {
      "image": [
        "https://files.readme.io/1dd8080-bigq-service-access.PNG",
        "bigq-service-access.PNG",
        1004,
        824,
        "#f8f8f8"
      ]
    }
  ]
}
[/block]
* In **step 3**, remember to chose **Create key** to download the **Private Key**
[block:image]
{
  "images": [
    {
      "image": [
        "https://files.readme.io/e1dbd5e-Screen_Shot_2018-11-14_at_2.51.26_PM.png",
        "Screen Shot 2018-11-14 at 2.51.26 PM.png",
        1126,
        386,
        "#f5f5f5"
      ]
    }
  ]
}
[/block]
**Key type** should be JSON
[block:image]
{
  "images": [
    {
      "image": [
        "https://files.readme.io/7ff6fa5-Screen_Shot_2018-11-14_at_2.51.08_PM.png",
        "Screen Shot 2018-11-14 at 2.51.08 PM.png",
        1150,
        794,
        "#f7f8f9"
      ]
    }
  ]
}
[/block]
* Click on the **CREATE** to download the private key.
* And **DONE** to create the service account.

## Step 2: Add Google BigQuery data source


[block:image]
{
  "images": [
    {
      "image": [
        "https://files.readme.io/719ea53-bigquery.png",
        "bigquery.png",
        595,
        717,
        "#f3f5f7"
      ],
      "caption": "Adding BigQuery data source",
      "sizing": "full"
    }
  ]
}
[/block]
* Go to [Data Sources Management](https://secure.holistics.io/manage/data_sources) and click "New Data Source" button.
* Fill in the name of the data source. Set the data source type to "BigQuery".
* Fill in the project ID of your BigQuery project.
* In the JSON credentials text box, copy and paste the content of JSON file downloaded in the previous step.
* Click on **Test connection** to ensure the connection works.
* Click on Submit button to finish.

Now you can use your BigQuery data source in your reports and ad-hoc queries!

# Google Sheets via BigQuery#
If you've added Google Sheets tables to your BigQuery project, you can query them in Holistics from your BigQuery connection after a few settings updates.

## Enable Google Drive API#
- Log in to your [Google Cloud Console](https://console.developers.google.com/apis/dashboard) and choose **APIs & Services > Dashboard** in the left navigation. Then click **Enable APIs and Services**

[block:image]
{
  "images": [
    {
      "image": [
        "https://files.readme.io/7612690-Screen_Shot_2018-11-14_at_4.41.01_PM.png",
        "Screen Shot 2018-11-14 at 4.41.01 PM.png",
        1322,
        338,
        "#f3f4f6"
      ],
      "sizing": "full"
    }
  ]
}
[/block]
Search for **Google Drive API**, select it, and click **Enable**.

[block:image]
{
  "images": [
    {
      "image": [
        "https://files.readme.io/332ed09-Screen_Shot_2018-11-14_at_4.44.04_PM.png",
        "Screen Shot 2018-11-14 at 4.44.04 PM.png",
        626,
        698,
        "#f4f4f4"
      ]
    }
  ]
}
[/block]
## Add Service Account client ID to the Google Sheet
- Open **[Google Cloud Console](https://console.cloud.google.com/iam-admin/serviceaccounts) > IAM & admin > Service accounts**
- Select the service account which is used to connect to BigQuery (in above instructions) and copy the email
[block:image]
{
  "images": [
    {
      "image": [
        "https://files.readme.io/add20ce-Screen_Shot_2018-11-14_at_4.51.39_PM.png",
        "Screen Shot 2018-11-14 at 4.51.39 PM.png",
        1084,
        578,
        "#f8f7f6"
      ]
    }
  ]
}
[/block]
- Open your **Google Sheet**, and click on the **Share** button, then enter the **Email** above to text box **People**, and click **Send**
[block:image]
{
  "images": [
    {
      "image": [
        "https://files.readme.io/2ad7ccf-Screen_Shot_2018-11-14_at_4.54.50_PM.png",
        "Screen Shot 2018-11-14 at 4.54.50 PM.png",
        1154,
        742,
        "#f8f8f9"
      ]
    }
  ]
}
[/block]
- And now you would be able to select the table whose source is the Google Sheet above.
