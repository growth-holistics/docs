---
title: "BigQuery Setup"
id: bigquery-setup
---
# Connecting Holistics to BigQuery  

This document shows steps to set up a new BigQuery data source for use with Holistics' reporting and adhoc query features. Following the steps below to set up Google BigQuery data source.

## Standard SQL queries

![](https://cdn.holistics.io/docs/readme/aa9b08e-bigquery-syntax.PNG)

## Step 1: Create Google service account

![](https://cdn.holistics.io/docs/readme/417fa95-service_account.png)

* Go to <a href="https://console.developers.google.com/iam-admin/serviceaccounts" target="_blank">Google console's service account page</a>
* Create a new service account by clicking on the **CREATE SERVICE ACCOUNT** button.

![](https://cdn.holistics.io/docs/readme/134fda8-Screen_Shot_2018-11-14_at_2.46.04_PM.png)

Fill up the form through each step

![](https://cdn.holistics.io/docs/readme/d672a61-Screen_Shot_2018-11-14_at_2.47.46_PM.png)

* For service account permissions in **step 2**, grant the required access to BigQuery. A BigQuery Admin role would have the required privileges.


![](https://cdn.holistics.io/docs/readme/1dd8080-bigq-service-access.PNG)

* In **step 3**, remember to chose **Create key** to download the **Private Key**

![](https://cdn.holistics.io/docs/readme/e1dbd5e-Screen_Shot_2018-11-14_at_2.51.26_PM.png)

**Key type** should be JSON

![](https://cdn.holistics.io/docs/readme/7ff6fa5-Screen_Shot_2018-11-14_at_2.51.08_PM.png)

* Click on the **CREATE** to download the private key.
* And **DONE** to create the service account.

## Step 2: Add Google BigQuery data source



![](https://cdn.holistics.io/docs/readme/719ea53-bigquery.png)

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


![](https://cdn.holistics.io/docs/readme/7612690-Screen_Shot_2018-11-14_at_4.41.01_PM.png)

Search for **Google Drive API**, select it, and click **Enable**.


![](https://cdn.holistics.io/docs/readme/332ed09-Screen_Shot_2018-11-14_at_4.44.04_PM.png)

## Add Service Account client ID to the Google Sheet
- Open **[Google Cloud Console](https://console.cloud.google.com/iam-admin/serviceaccounts) > IAM & admin > Service accounts**
- Select the service account which is used to connect to BigQuery (in above instructions) and copy the email

![](https://cdn.holistics.io/docs/readme/add20ce-Screen_Shot_2018-11-14_at_4.51.39_PM.png)

- Open your **Google Sheet**, and click on the **Share** button, then enter the **Email** above to text box **People**, and click **Send**

![](https://cdn.holistics.io/docs/readme/2ad7ccf-Screen_Shot_2018-11-14_at_4.54.50_PM.png)

- And now you would be able to select the table whose source is the Google Sheet above.
