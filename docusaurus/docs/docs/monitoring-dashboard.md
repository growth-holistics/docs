---
title: "Monitoring Dashboards"
description: This page describes Holistics monitoring tools that can be used to track users' activities on the platform

---

<!-- :::tip Knowledge Checkpoint
We think it would be best if you have a clear understanding of these concepts before reading this documentation: 
- [Job Queue Management](job-queue-management)
::: -->

With [Admin](permission-system#roles-and-resource-permissions-matrix) role, there are multiple Holistics tools that you can utilize to monitor operations on your resources.

:::info 
Enterprise clients can get more specific and detailed reports on a regular basis. Please contact us for more information.
:::

## Activity Monitoring

The Activity Logs Dashboard is a realtime audit trail that documents each user’s activities, including what resources they have viewed/ made changes to, timestamp of dates and times and even their IP addresses. You can also use the built-in filter to query your desired log.

To access Activity Logs, go to <span style= {{ verticalAlign: "middle" }} class="material-icons">
menu </span> Menu -> <span style= {{ verticalAlign: "middle" }} class="material-icons">list</span> Activity Logs.

![](https://cdn.holistics.io/docs/data-security/activitylog.png)


## Job Monitoring
 The Job Monitoring Dashboard records in realtime every job executed against your resources, timestamp of dates and times, status and the user who triggered the jobs. There is a built-in filter to help you query the records you need.

 To access Job Monitoring, go to <span style= {{ verticalAlign: "middle" }} class="material-icons">
menu </span> Menu -> <span style= {{ verticalAlign: "middle" }} class="material-icons">monitor</span> Jobs Monitoring.

    
![](https://cdn.holistics.io/docs/data-security/jobmonitor.png)

## Monitoring Log Retention Period


Refer to this table below for Holistics log retention period policy. 

| Dashboard Type  &nbsp  &nbsp  &nbsp | Retention Period (months) |
| --- | --- |
| Activity Logs | <center>6</center> |
| Jobs Monitoring | <center>3</center> |
