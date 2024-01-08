---
title: "Job Monitoring"
description: "Job Monitoring Dashboard records in realtime every job executed against your resources, timestamp of dates and times, status and the user who triggered the jobs."
---

:::tip Knowledge Checkpoint
A grasp of these concepts will help you understand this documentation better:
- [Job Queues and Workers](job-queues-and-workers)
:::
:::info Notes
- This page is accessible by [Admins](/docs/user-types) only
:::


## What is the Job Monitoring page?

The Job Monitoring page displays in realtime every job executed in your Holistics workspace.
It includes helpful details such as:
- **Source** of the job
- **Timestamps** (creation, start, end)
- **Durations**
  - Pending duration: How long the job waited in the queue
  - Running duration: How long the job ran
- **Status** of the job
- **User** who triggered the job.

There is also a built-in filter to help you query the records you need.

![](https://cdn.holistics.io/docs/jobs/jobs-monitoring.png)

## How to access

To access Job Monitoring, go to <span style= {{ verticalAlign: "middle" }} class="material-icons">
menu </span> Menu -> <span style= {{ verticalAlign: "middle" }} class="material-icons">monitor</span> Jobs Monitoring.

![](https://cdn.holistics.io/docs/jobs/go-to-jobs-monitoring.png)

Or you can use the direct link corresponding to your workspace's domain. Here are the links for the common domains:
* APAC: https://secure.holistics.io/manage/jobs
* US: https://us.holistics.io/manage/jobs
* EU: https://eu.holistics.io/manage/jobs

## Monitoring Job Queues & Workers
In the **Job Queues & Workers** tab, you will find a listing of your Job Workers, including:
* **Percentage**: Percentage of Job Workers that are busy
  * I.e. The percentage of Busy Workers over Total Workers.
* **Busy Workers**: Number of Job Workers that are actively executing Jobs.
* **Total Workers**: Total number of Job Workers that are available in a certain Job Queue.

![](https://cdn.holistics.io/docs/jobs/job-workers-monitoring.png)

## Filtering Jobs

The built-in filter allows you to narrow down jobs that fit your pre-defined set of criteria in the Job Monitoring Dashboard.

### Job Status Filter

This filter will help you to find jobs by their statuses. To learn more about all job status available in Holistics, please refer to [Job Queue Management](job-queues-and-workers#life-cycle-of-a-job).

We also offer **two additional filters** for common job status:
- **All unfinished statuses**: which include **Starting**, **Pending**, **Running**.
- **All finished statuses**: which include **Success**, **Failure**, **Already Existed**, **Cancelling**, **Cancelled**.

![](https://cdn.holistics.io/docs/job-monitoring/job-status-pic.png)


### Source Type Filter

This filter is useful to discover all jobs that have been fired by a particular type of resources.
![](https://cdn.holistics.io/docs/job-monitoring/source-type.png)


## Data Retention Period

Please refer to our [Data Retention Policy](data-retention-period) for more information.

