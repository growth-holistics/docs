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

Refer to this [docs](job-queues-and-workers#default-slots-for-specific-job-queues) for the detailed list of queues and their default worker count for each account.


## Slack Report Expiration 

:::info
Read more about **Slack-scheduled reports** [here](delivery/slack-schedules).
:::

The reports sent to Slack channel will be expired after **a week**.


