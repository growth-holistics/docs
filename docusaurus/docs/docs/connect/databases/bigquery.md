---
title: 'Connect to BigQuery'
---

<a href="https://cloud.google.com/bigquery/" target="_blank">BigQuery</a> is Google's serverless data warehouse solution designed for analytics. 

In this document, we will walk you through the steps to 

- Create a service account for Holistics to interact with your BigQuery data
- Connect BigQuery to Holistics as a data source.


## Step 1: Create a Service Account for Holistics

- Go to <a href="https://cloud.google.com/" target="_blank">Google Cloud Console</a> page. Create a new project if you are starting from scratch, or select an existing project that already contains data you need to model.

  ![](https://holistics-cdn.s3.ap-southeast-1.amazonaws.com/docs/connection_settings/bigquery/bq01-select-project.png)

- From the left navigation bar, navigate to **IAM & Admin > Service Accounts** and click **CREATE SERVICE ACCOUNT**. 

  ![](https://holistics-cdn.s3.ap-southeast-1.amazonaws.com/docs/connection_settings/bigquery/bq03-create-service-accounts.png)

  The service account allows you to control the features that Holistics have access to. Fill in the account details and click **Create**.

  ![](https://holistics-cdn.s3.ap-southeast-1.amazonaws.com/docs/connection_settings/bigquery/bq04-service-account-details.png)

- Next, click **Select a role > BigQuery User** to grant permission to the account.

  ![](https://holistics-cdn.s3.ap-southeast-1.amazonaws.com/docs/connection_settings/bigquery/bq05-set-role.png)

  More details about roles in <a href="https://cloud.google.com/iam/docs/understanding-roles?&_ga=2.153828155.-2035801214.1528358046#bigquery-roles" target="_blank">Google's official docs</a>.

  After that, click **Done** to finish the account setup. You now have a service account for Holistics to interact with your project. 

- Next, at the service account you have just created, click on **Actions > Create key** to create a private key for the account. **Key type** should be JSON.

  ![](https://holistics-cdn.s3.ap-southeast-1.amazonaws.com/docs/connection_settings/bigquery/bq07-json-key.png)

  Download and store the JSON file in a safe location. This file will be used to connect your BigQuery account to Holistics.

## Step 2: Add Google BigQuery data source to Holistics

- From Holistics app's header bar, open **Organization Settings** menu -> **Data Sources**. 

  ![](https://holistics-cdn.s3.ap-southeast-1.amazonaws.com/docs/connection_settings/bigquery/bq08-holistics-datasources.png)

- Click **New Data Source** button, and select **Google BigQuery** as the database type. Fill in the display name for the data source, the project ID of your BigQuery project. The project ID can be found in the JSON key file.

  In the JSON credentials box, paste in the content of the JSON file downloaded in the previous step.

  ![](https://holistics-cdn.s3.ap-southeast-1.amazonaws.com/docs/connection_settings/bigquery/bq09-holistics-connect.png)

- Click on **Test connection** to ensure the connection works, and then **Save** to finish.

Now you can start using Holistics to import, transform and model data in your BigQuery data warehouse.