---
title: Free PostgreSQL Cloud Database with ElephantSQL
sidebar_label: Free PostgreSQL with ElephantSQL
---

<figure class='video-container'>
  <iframe src="https://www.youtube.com/embed/jAtZh8RB1lU" frameborder="0" 
    allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture" allowfullscreen>
  </iframe>
</figure>

The days of manually combining and merging spreadsheet files into a report are over! This guide will show you how to build an automated report that accepts scheduled imports of your spreadsheets, using Holistics and a free cloud database service called ElephantSQL. This is especially useful if you just want to test things out, and aren't sure whether to use services like Amazon or Google to create your cloud database. 

For those of you who haven't got a database, [ElephantSQL offers a free tier](https://elephantsql.com), for a small PostgreSQL cloud database instance! It **literally takes less than 10 seconds to setup**, and will let you use our powerful Holistics features to automate your spreadsheet reporting process.

## How It Works
Head on over to the ElephantSQL website at <a href="https://elephantsql.com" target="_blank">https://elephantsql.com</a>, create an account and select the free tier. Now you just need to give your database instance a name, select the region and data center (typically one that's closest to you), click create instance and you're done!

![Create a free PostgreSQL database](https://cdn.holistics.io/guides/elephant-sql.gif)


Connecting your new cloud database to Holistics requires just a few details. Click on your new database to pull up its details, and copy over the following information of **1. Host, 2. Database Name and Username, 3. Password and 4. Port**.

![Database details to connect to Holistics](https://cdn.holistics.io/guides/elephant-dbdetails.png)


Now that your database is connected, you're ready to begin merging your spreadsheets to create your Holistics reports! The two examples given in the video are:


- Adding date and monthly price data from three different spreadsheets into a single report automatically, using **Append** mode in Data Imports. <a href="https://youtu.be/jAtZh8RB1lU?t=1m10s" target="_blank">[1:10]</a>
- Updating existing records and adding new data from two different spreadsheets into a report, to update the order delivery status from *Pending* to *Delivered* or *Cancelled*. This uses the <a href="https://docs.holistics.io/docs/incremental" target="_blank">**Incremental** import mode</a> for Data Imports. <a href="https://youtu.be/jAtZh8RB1lU?t=2m57s" target="_blank">[2:57]</a>

You can read more about using <a href="https://docs.holistics.io/v2.0/docs/data-imports" target="_blank">Data Imports for different data sources and Incremental imports at our documentation page here</a>, and learn how to use our <a href="https://www.holistics.io/features/report-editor/" target="_blank">Report Editor to point and click your way to building your reports on our feature page here</a>.
