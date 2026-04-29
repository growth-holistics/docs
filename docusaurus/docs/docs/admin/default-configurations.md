---
title: "Default configurations"
sidebar_label: "Default Configurations"
description: "Holistics's rows limits configurations and other default settings"
---

## Introduction

This document summarizes default configurations of common Holistics features. This includes resources allocations, configurations and limits.


## Rows Limits on Viewing & Exporting Data {#row-limits}

To avoid stressing load on your database and better user experience, Holistics imposes the following limits for viewing and exporting data:

- For **viewing & exporting data**: The maximum number of rows you can explore/export is **1 million rows**.
- For **[Google Sheet Export](/docs/delivery/google-sheets)**: We impose a limit of **15,000 rows** per export. However you can request us to increase this limit, please follow the instructions [here](/docs/delivery/google-sheets#how-can-i-export-more-than-15000-rows-on-google-sheet-export).

**Note:** The **Row Limit** setting on each chart (found under the **'Run'** button) also limits the number of rows in your export. Increase this value if your export is capped.

## Data Modeling Preview

By default, **Data Modeling Preview** will load the first **100,000 rows**.

## Job Queue Workers 

Refer to this [docs](/docs/job-queues-and-workers#default-slots-for-specific-job-queues) for the detailed list of queues and their default worker count for each account.

## Slack Report Expiration 

:::info
Read more about [Slack-scheduled Reports](/docs/delivery/slack-schedules).
:::

The reports sent to Slack channel will be expired after **a week**.
