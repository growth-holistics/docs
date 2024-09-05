---
title: Spinning Up Google BigQuery For Data Warehousing
sidebar_label: Spin up Google BigQuery
description: How to setup Google BigQuery in under 3 minutes, as your data warehouse. Google BigQuery has a free tier too, so make use of it.
---

<!-- Deprecated -->

<head>
   <meta name="robots" content="noindex, nofollow"/>
</head>


:::info
Holistics requires you to [have a SQL database](/docs/connect/dont-have-sql-database.md) to host your data. If you don't currently have one, this guide shows you how to set up one with Google BigQuery.
:::

With cloud services today like <a target="_blank" href="https://console.cloud.google.com/">Google Cloud Platform (GCP)</a> and Holistics, setting up a data warehouse is insanely simple. In this video,
we’ll show you how to set up a Google BigQuery data warehouse **in 3 minutes**, and connect it to Holistics. BigQuery Stores the **first 10 GB and processes 1 TB of queried data per month for free**, which is pretty excellent for a free tier, so do make use of this.

<figure class='video-container'>
  <iframe src="https://www.youtube.com/embed/vvFVcaBJdiQ" frameborder="0" 
    allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture" allowfullscreen>
  </iframe>
</figure>


First, setup and login to your [Google Cloud Console](https://console.cloud.google.com). Select or create a project, navigate to BigQuery in your side menu, and create a new dataset. A dataset functions like a "folder" for your data tables that you want to upload.

<img alt="Create a new BigQuery instance and setup a dataset." title="" src="https://cdn.holistics.io/guides/bigq-dataset.png" width="1918" height="1006" />

Under the *IAM & Admin* menu, create a <a target="_blank" href="https://console.cloud.google.com/iam-admin/serviceaccounts">new service account with BigQuery access</a>, to generate a JSON key for connecting BigQuery to Holistics, to manage our data.

Save this JSON file for later. Remember to give this account sufficient BigQuery role privileges, such as *BigQuery Admin* permissions.

<img alt="Save your JSON file from your new service account to connect BigQuery later." title="" src="https://cdn.holistics.io/guides/bigq-json.png" width="1920" height="1006" />

Now, to <a target="_blank" href="https://secure.holistics.io/manage/data_sources">add a new data source to Holistics</a>, just select BigQuery from the dropdown menu, copy your Google Project ID value from your Google console, paste the JSON key in, then test and save your BigQuery data source. That's it! You've setup a data warehouse!

<img alt="Your BigQuery data warehouse is now connected and ready!" title="" src="https://cdn.holistics.io/guides/bigq-connect.png" width="1920" height="1006" />

Now you can begin moving data into BigQuery for your analytics. Use our **Data Import** features, to schedule the <a target="_blank" href="https://www.holistics.io/features/data-imports/">automatic import of data from other data sources and databases</a> into BigQuery, to begin building your reports and dashboards.

<div class="img-frame">
    <img src="https://cdn.holistics.io/landing/features/data-imports/db-import.gif" alt="Moving database tables from MySQL to PostgreSQL" width="1530" height="851" />
</div>


For more information on how to start using Holistics, please have a look at our [supporting documentation](https://docs.holistics.io/). 
If you have other questions you need help with, please feel free to contact us directly [here](https://www.holistics.io/contact-us/). See you on Holistics!
