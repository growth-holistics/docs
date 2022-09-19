---
title: 'Monitoring Dashboard'
description: This page describes Holistics monitoring tools that can be used to track users' activities on the platform
---

<!-- :::tip Knowledge Checkpoint
We think it would be best if you have a clear understanding of these concepts before reading this documentation:
- [Job Queue Management](job-queue-management)
::: -->

With [Admin](permission-system#roles-and-resource-permissions-matrix) role, there are multiple Holistics tools that you can utilize to monitor operations on your resources.

:::info
Enterprise clients can get more specific and detailed reports on a regular basis. Please contact support@holistics.io for more information.
:::

## Activity Monitoring

### What is the Activity Monitoring Dashboard?

The Activity Logs Dashboard is a realtime audit trail that documents each user’s activities, including what resources they have viewed/ made changes to, timestamp of dates and times and even their IP addresses. You can also use the built-in filter to query your desired log.

### How to access the Activity Monitoring Dashboard?

To access Activity Logs, go to <span style= {{ verticalAlign: "middle" }} class="material-icons">
menu </span> Menu -> <span style= {{ verticalAlign: "middle" }} class="material-icons">list</span> Activity Logs.

![](https://cdn.holistics.io/docs/data-security/activitylog.png)

## Filtering activities 

The built-in filter allows you to narrow down activities that fit your pre-defined set of criteria in the Activity Monitoring Dashboard. 

### Action Filter

All recorded users' activities will fall under one of our pre-set categories, which is helpful when you want to search by action type using this filter. 

![](https://cdn.holistics.io/docs/filter1.png)


Below is the list of all recorded activity types in Holistics.


<div style={{overflowY:"scroll",height:'200px',}}>
    <table style={{width:"100%"}}>
    <tr>
        <td style={{width:"40%"}}><b>No</b>.</td>
        <td><b>Activity</b></td>
    </tr>
    <tr>
        <td>1</td>
        <td>View report</td>
    </tr>
    <tr>
        <td>2</td>
        <td>Submit report</td>
    </tr>
    <tr>
        <td>3</td>
        <td>Update report</td>
    </tr>
    <tr>
        <td>4</td>
        <td>Create report</td>
    </tr>
    <tr>
        <td>5</td>
        <td>Destroy report</td>
    </tr>
    <tr>
        <td>6</td>
        <td>Export report</td>
    </tr>
    <tr>
        <td>7</td>
        <td>View dashboard</td>
    </tr>
    <tr>
        <td>8</td>
        <td>Login</td>
    </tr>
    <tr>
        <td>9</td>
        <td>Activate account</td>
    </tr>
    <tr>
        <td>10</td>
        <td>Add user to group</td>
    </tr>
    <tr>
        <td>11</td>
        <td>Remove user from group</td>
    </tr>
    <tr>
        <td>13</td>
        <td>Create user</td>
    </tr>
    <tr>
        <td>12</td>
        <td>Invite user</td>
    </tr>
    <tr>
        <td>14</td>
        <td>View dataset</td>
    </tr>
    <tr>
        <td>15</td>
        <td>Create dataset</td>
    </tr>
    <tr>
        <td>16</td>
        <td>Update dataset</td>
    </tr>
    <tr>
        <td>17</td>
        <td>Delete dataset</td>
    </tr>
</table>
</div>

<br/>

### Target Class Filter
This filter will help you scope down all operations that have been done against a particular target group. 

![](https://cdn.holistics.io/docs/filter2.png)

Below is the list of all target classes in Holistics. 

<div style={{overflowY:"scroll",height:'200px',}}>
    <table style={{width:"100%"}}>
    <tr>
        <td style={{width:"50%"}}><b>No</b>.</td>
        <td><b>Target Class</b></td>
    </tr>
    <tr>
        <td>1</td>
        <td>User</td>
    </tr>
    <tr>
        <td>2</td>
        <td>Group</td>
    </tr>
    <tr>
        <td>3</td>
        <td>Query Report</td>
    </tr>
    <tr>
        <td>4</td>
        <td>Email Schedule</td>
    </tr>
    <tr>
        <td>5</td>
        <td>Dashboard</td>
    </tr>
    <tr>
        <td>6</td>
        <td>Report Category</td>
    </tr>
    <tr>
        <td>7</td>
        <td>Shared Filter</td>
    </tr>
    <tr>
        <td>8</td>
        <td>Dataset</td>
    </tr>
</table>
</div>


## Job Monitoring

### What is the Job Monitoring Dashboard?

The Job Monitoring Dashboard records in realtime every job executed against your resources, timestamp of dates and times, status and the user who triggered the jobs. There is a built-in filter to help you query the records you need.

### How to access Job Monitoring Dashboard?

To access Job Monitoring, go to <span style= {{ verticalAlign: "middle" }} class="material-icons">
menu </span> Menu -> <span style= {{ verticalAlign: "middle" }} class="material-icons">monitor</span> Jobs Monitoring.

![](https://cdn.holistics.io/docs/data-security/jobmonitor.png)

## Filtering jobs

The built-in filter allows you to narrow down jobs that fit your pre-defined set of criteria in the Job Monitoring Dashboard. 

### Job Status Filter

This filter will help you to find jobs by their statuses. To learn more about all job status available in Holistics, please refer to [Job Queue Management](job-queues-and-workers#life-cycle-of-a-job).

We also offer **two additional filters** for common job status:
- **All unfinished statuses**: which include **Queued**, **Created**, **Running**.
- **All finished statuses**: which include **Success**, **Failure**, **Already Existed**, **Cancelling**, **Cancelled**.

![](https://cdn.holistics.io/docs/job-status-filter.jpg)


### Source Type Filter

This filter is useful to discover all jobs that have been fired by a particular type of resources.

![](https://cdn.holistics.io/docs/source-type-filter.png)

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
</table>
</div>




## Data Retention Period

Refer to this table below for Holistics monitoring log retention period policy.

| Dashboard Type &nbsp &nbsp &nbsp | Retention Period (months) |
| -------------------------------- | ------------------------- |
| Activity Logs                    | <center>6</center>        |
| Jobs Monitoring                  | <center>3</center>        |
