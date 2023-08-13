---
title: "Default Configurations"
description: "This highlights Holistics's default configurations for data modeling preview, data exploration/export limits, job queue workers"
---

## Introduction

This document summarizes default configurations of common Holistics features. This includes resources allocations, configurations and limits.

## Data Modeling Preview

By default, **Data Modeling Preview** will load the first **100,000 rows**.

## Data Exploration & Export 

:::info
Read more about **Data Exploration** [here](how-data-exploration-works) or **Export Report** feature [here](delivery/export-data).
:::

To avoid high load on your database and provide good user experience, the limits for data exploration and export are as below:

- For 3.0 reports, the maximum number of rows you can explore/export is **1 million rows**.
- For 2.0 reports, the maximum number of rows you can explore/export is **1 million rows**.
    
    However, there is no restriction if you select [Non-select query option](query-editor#running-non-select-sql-queries) when doing a data exploration or export your report.
    
- For **Google Sheet Export**, the **soft export limit** is 15000 rows. To request a higher limit, follow the instructions in this [docs](delivery/google-sheets#how-can-i-export-more-than-15000-rows-on-google-sheet-export).

## Job Queue Workers 

:::info
Read more about **Job Queues & Workers** [here](job-queues-and-workers).
:::

Below is the default list of job queues and their default worker count. This is a soft limit, which means that it can be increased by purchasing more workers. 

<table>
<thead>
  <tr>
    <th>Queue</th>
    <th>Default Slot</th>
    <th>Action included</th>
  </tr>
</thead>
<tbody>
  <tr>
    <td>Default</td>
    <td>5</td>
    <td>1. Create/Update Custom Field
    <br/>2. Refresh Models and Dependant Models
    <br/>3. Run Adhoc Query
    <br/>4. Explore Dataset
    </td>
  </tr>
  <tr>
    <td>Filter</td>
    <td>3</td>
    <td>1. Filter suggestion
      <br/> 2. Process filter in Dashboard
    </td>
  </tr>
  <tr>
    <td>Report</td>
    <td>10</td>
    <td>Execute report/widget</td>
  </tr>
  <tr>
    <td>Prefetch</td>
    <td>2</td>
    <td>1. Synchronize Schema <br/>2. Prefetch Filter Cache  </td>
  </tr>
  <tr>
    <td>Preview</td>
    <td>3</td>
    <td>1. Validate Data Import <br/>2. Preview Report/Query</td>
  </tr>
  <tr>
    <td>Export</td>
    <td>10</td>
    <td>1. Export Dashboard <br/> 2. Export Dashboard Widget/Report</td>
  </tr>
  <tr>
    <td>Email Schedule</td>
    <td>2</td>
    <td>Executing schedule (Email, Slack, SFTP, Google Sheet)</td>
  </tr>
  <tr>
    <td>Data Import (Version 3.0 and below)</td>
    <td>2</td>
    <td>Executing Data Import</td>
  </tr>
  <tr>
    <td>Data Transform</td>
    <td>2</td>
    <td>Executing Data Transform (or Storage Settings)</td>
  </tr>
  <tr>
    <td>Validate</td>
    <td>5</td>
    <td>1. Validate Table Structure in Data Transform 
    <br/>2. Validate Query in Data Transform
    <br/>3. Preview Data Transform
    </td>
  </tr>
</tbody>
</table>



<table>
<thead>
  <tr>
    <th>Embed Analytics Queue</th>
    <th>Default Slot</th>
    <th>Action included</th>
  </tr>
</thead>
<tbody>
  <tr>
    <td>Embed</td>
    <td>0</td>
    <td>1. Execute Embedded Dashboard Widget/Report  
      <br/>2. Export Embedded Dashboard
      <br/>3. Export Embedded Dashboard Widget/Report
    </td>
  </tr>
</tbody>
</table>


If you want to enabled our Embedded Analytics feature, please refer to our doc about [Embedded Analytics](/docs/embedded-analytics/index.md) for more information.

Your account’s configuration might be different from the default above. Please contact us by sending an email to support@holistics.io to find out your current setup.

Do note that the Embedded Analytics feature utilizes a special type of worker called Embed Worker. They are separate and can be manually adjusted from the Embed Analytics Manager.

## Slack Report Expiration 

:::info
Read more about **Slack-scheduled reports** [here](delivery/slack-schedules).
:::

The reports sent to Slack channel will be expired after **a week**.


