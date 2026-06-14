---
title: "How to report slow-running jobs"
description: "What information to include when filing a support ticket for a slow-running job in Holistics, so the support team can diagnose and resolve the issue faster."
---

Holistics is here to help! Please send us a ticket via support@holistics.io should you encounter slow-running jobs while using our application. To help us serve you better, consider including these suggested information in your request:

:::info
**Important:** When comparing jobs’ execution time between Holistics and your database, please make sure to run those jobs using the same database user credentials.
:::


### ✅ Attach your support request with the ID of the job
Holistics offers [Job Monitoring dashboard](/docs/monitoring/job-monitoring) which records every job executed.

Please access this dashboard to find the ID of the slow-running job and send it to us.

<img alt="" title="" src="https://cdn.holistics.io/job-queue-management/job1.png" width="2182" height="364" />

### ✅ Share with us your thoughts on what you've expected of the job's performance
We would love to gain insights on your expectations of the job's execution speed. If possible, we are keen to know why you have adopted these expectations (i.e that is the normal performance of the applications that you have used).

### ✅(Optional) include a before/ after log that demonstrates a performance degradation
If your normal jobs become noticeably slower, you can add a before/ after log showing the differences in these jobs’ duration (using the Job Monitoring dashboard like above).

### ✅ (Optional) check the job logs to see which steps take long time to finish
You can see the detailed logs of your job by selecting the Logs button in Jobs Monitoring dashboard. This log is helpful to pinpoint what step(s) is slow.

<img alt="" title="" src="https://cdn.holistics.io/job-queue-management/job2.png" width="1722" height="492" />

# References
* [Job Queues and Workers](/docs/jobs/queues-and-workers)