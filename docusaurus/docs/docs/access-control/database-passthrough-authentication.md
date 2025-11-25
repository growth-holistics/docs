---
title: "Database Passthrough Authentication for Databricks"
sidebar_label: "Database Passthrough Authentication"
description: "Leverage your data warehouse security policies by authenticating users with their individual database credentials"
---

:::info Beta Availability
This feature is currently in open beta for **Databricks** with support for additional databases coming soon.
Please contact us to get access to the beta program.
:::

## Introduction

Database passthrough authentication allows organizations to enforce data security policies at the **data warehouse level** rather than within individual applications. Key benefits included:

- **Centralized Security Management**: Apply the same data security policies across multiple applications and tools
- **Granular Access Control**: Leverage your existing role-based access controls (RBAC) from your data warehouse
- **Reduced Duplication**: Eliminate the need to maintain separate security configurations in each BI tool

## How it works
<img src="https://media.holistics.io/02d4550f-databricks-oauth-passthrough.png" alt="Database Passthrough Authentication for Databricks" />

## Step-by-Step Setup

### Step 1: Register Holistics as a custom OAuth application in Databricks
- Follow this Databricks documentation: https://docs.databricks.com/aws/en/integrations/enable-disable-oauth#enable-custom-oauth-applications-using-the-databricks-ui

- Set these settings at the "Add Connection" page:
  - Redirect URLs:
```
https://secure.holistics.io/data_sources/oauth_callback
https://eu.holistics.io/data_sources/oauth_callback
https://us.holistics.io/data_sources/oauth_callback
```

  - Access Scopes: choose **All APIs**
  - Client secret: tick **Generate a client secret**
  - Access token TTL: **1440** (minutes)
  - Refresh token TTL: **129600** (minutes)

Copy and save the **Client ID** and **Client secret** after creating the application for later use.

<img src="https://media.holistics.io/b9c8f19d-databricks-custom-oauth-app.png" alt="Databricks Custom OAuth Application" style={{ border: "1px solid #eaecef" }} />

### Step 2: Configure the data source in Holistics as a passthrough data source
- Visit the "Data sources page" in Holistics (/manage/data_sources)
- Add a new data source with Personal Access Token. Skip if you already have a data source configured.
- Click the "Passthrough" on the data source listing page

<img src="https://media.holistics.io/03b23a42-datasource-passthrough-config.png" alt="Passthrough Data Source Configuration"/>
<br/>
<br/>

- Submit the "Client ID" and "Client secret" that you copied from the previous step

## Login to the data source
- Visit the "My account" page in Holistics (/users/settings)
- Find the "Database Authentication" section to login

<img src="https://media.holistics.io/096df796-my-account-oauth-login.png" alt="My Account OAuth Login"/>

## Impacted Features

Once setup, all features will leverage the database credentials to authenticate with the database, such as:
- View a dashboard
- Explore data on a dashboard
- Explore data on a dataset/data model
- Run a SQL in the query editor
- View suggestion values of a filter
- Email/Slack/Google Sheet/Data Alert/Webhook
- Direct Data Export: Excel, CSV
- and more...

These features will **not work** with passthrough authentication:
- [Query Model Persistence](/docs/persistence)

## FAQs

### Q: How does passthrough authentication affect data caching?
A: Each user will have their own private cache to ensure data security.

### Q: Can I use both shared and personal authentication simultaneously?
A: No, Holistics will only use the personal credentials, this is to ensure that the data access is consistent and secure.

### Q: How are credentials secured within Holistics?
A: Credentials are fully encrypted (using AES) and stored in Holistics database.

### Q: What if the user is revoked access from the database?
A: The user won't be able to execute any queries on the data source, but if there is [cached data on Holistics](/docs/data-caching), the user will still be able to view the cached data.
