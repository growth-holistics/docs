---
title: "Job Monitoring"
description: "Job Monitoring Dashboard records in realtime every job executed against your resources, timestamp of dates and times, status and the user who triggered the jobs."
---

:::tip Knowledge Checkpoint
We think it would be best if you have a clear understanding of these concepts before reading this documentation: 
- [Job Queues and Workers](job-queues-and-workers)
:::


## What is the Job Monitoring Dashboard?

The Job Monitoring Dashboard records in realtime every job executed against your: 

- Resources
- Timestamp of dates and times
- Pending duration
- Status
- The user who triggered the jobs.

There is also a built-in filter to help you query the records you need.

## How to access 

To access Job Monitoring, go to <span style= {{ verticalAlign: "middle" }} class="material-icons">
menu </span> Menu -> <span style= {{ verticalAlign: "middle" }} class="material-icons">monitor</span> Jobs Monitoring.

![](https://cdn.holistics.io/docs/job-monitoring/job-monitoring-full.png)

## Filtering jobs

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

 Below is the list of all possible source types. 

<div style={{overflowY:"scroll",height:'200px',}}>
    <table style={{width:"100%"}}>
    <tr>
        <td style={{width:"50%"}}><b>No</b>.</td>
        <td><b>Target Class</b></td>
    </tr>
    <tr>
        <td>1</td>
        <td>Query Report</td>
    </tr>
    <tr>
        <td>2</td>
        <td>Shared Filter</td>
    </tr>
    <tr>
        <td>3</td>
        <td>Email Schedule</td>
    </tr>
    <tr>
        <td>4</td>
        <td>Dashboard</td>
    </tr>
    <tr>
        <td>5</td>
        <td>Data Import</td>
    </tr>
    <tr>
        <td>6</td>
        <td>Data Transform</td>
    </tr>
    <tr>
        <td>7</td>
        <td>Data Transport</td>
    </tr>
    <tr>
        <td>8</td>
        <td>Adhoc Query</td>
    </tr>
    <tr>
        <td>9</td>
        <td>Query Metric</td>
    </tr>
    <tr>
        <td>10</td>
        <td>Dashboard Widget</td>
    </tr>
    <tr>
        <td>11</td>
        <td>Metric Sheet Row</td>
    </tr>
    <tr>
        <td>12</td>
        <td>Data Model</td>
    </tr>
    <tr>
        <td>13</td>
        <td>Data Model Persistence</td>
    </tr>
    <tr>
        <td>14</td>
        <td>Dataset</td>
    </tr>
</table>
</div>


## Data Retention Period

Please refer to our [Data Retention Policy](data-retention-period) for more information.

