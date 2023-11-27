---
title: "Job Queue System and Workers"
---

This document talks about **Holistics Job Queue System**: How Holistics processes requests whenever users open a dashboard.

## High level Mechanism

In Holistics, when a user opens a report, we construct a SQL query that is sent to the customer's data warehouse, wait for it to finish and visualize the results.

Since the analytical SQL queries take time (seconds to minutes), it is usually not a good idea to handle this using synchronous web requests. A more scalable solution is to use a *background job queue system.*

A typical flow would look like:

1. When a user views a report, a job is created and pushed into a job queue.
2. A worker picks up the job, constructs the SQL queries, then runs them against customer’s data warehouse
3. Once the query is finished, the result set is visualized and presented to the user’s browser.

![](https://cdn.holistics.io/docs/job-queue-system/high-level.png)


**What kind of actions will create a job?** 

Usually actions that involve running a SQL against the customer’s data warehouse: 

- Users viewing dashboards
- Email schedules triggered
- Etc.

## What is a Worker/Concurrent Worker?

![](https://cdn.holistics.io/docs/job-queue-system/worker.png)


A worker (or concurrent worker) is an actor that processes jobs pushed into the queue. Jobs in a queue are processed sequentially. An available worker will pick up the next job and process it. Once done, the worker releases the job and picks up the next one.

Think of workers as the staff behind the counters when you visit a bank: You queue in a line; and when it’s your turn, the next available bank officer will attend to you.

*Each Holistics customer (tenant) has a fixed number of workers* that can be adjusted/purchased. The more concurrent workers a tenant has, the higher volume of concurrent queries one can run.


## Life Cycle of a Job
![](https://cdn.holistics.io/docs/job-queue-system/job-statuses.png)

:::info New Job Statuses
We are rolling out new Job Statuses to make them more intuitive.  
Please refer to this [Community post](https://community.holistics.io/t/survey-on-new-holistics-job-statuses/1269) for more details.  
Note that Holistics [APIs](/api) still use the <i>old</i> Job statuses (<i>created</i> and <i>queued</i>).
:::

<table>

<thead>
<tr>
    <th>Status</th>
    <th>Description</th>
    <th><i>New Status</i></th>
    <th><i>New Description</i></th>
</tr>
</thead>
<tbody>
  <tr>
    <td><b>created</b></td>
    <td><s>When a job is first triggered (whenever you click <i>Submit</i> or <i>Create</i> button), it will have <b>created</b> status.</s>
    </td>
    <td><i><b>pending</b></i></td>
    <td><i>This job is waiting for an available job worker in your workspace.</i></td>
  </tr>

  <tr>
    <td><b>queued</b></td>
    <td><s> Depend on the default slot limit of <b>a specific queue</b> in your tenant/company, if the slot is currently <b>not fully occupied</b>, the <b>created</b> job will be <b>queued</b>.</s>
    </td>
    <td><i><b>starting</b></i></td>
    <td><i>This job is being picked up/started by an available job worker and is going to be executed shortly.</i></td>
  </tr>

  <tr>
    <td><b>running</b></td>
    <td><s>  Depend on the available slots of our concurrent running workers, Holistics will then <b>execute/run</b> jobs which are currently being <b>queued</b>.</s>
    </td>
    <td><i><b>running</b></i></td>
    <td><i>This job is being executed by a job worker.</i></td>
  </tr>

   <tr>
    <td><b>success</b></td>
    <td>  If the job runs successfully, it will have <b>success</b> status.
    </td>
  </tr>

  <tr>
    <td><b>failure</b></td>
    <td>   If the job runs unsuccessfully, it will have <b>failure</b> status.
    </td>
  </tr>


   <tr>
    <td><b>cancelling</b></td>
    <td>   While a job is running, if you manually cancel the job, it will have <b>cancelling</b> status.
    </td>
  </tr>

  <tr>
    <td><b>cancelled</b></td>
    <td>If the job is cancelled successfully, it will have <b>cancelled</b> status.
    </td>
  </tr>

  <tr>
    <td><b>already_existed</b></td>
    <td> When a job have this status, it means that this job currently coincides with the previous jobs <b>created / queued / being run</b>.
    </td>
  </tr>
</tbody>
</table>


## Type of Job Queues

*Each Holistics customer has their own job queue and workers*. This ensures one customer overloading the job queue will have zero to little effect to other customers’ system.

Furthermore, depending on the nature of the job, it will be classified into different queues (or pools). For example, a **Report job** runs in a different queue than a **Data Transform job.**

<img src="https://cdn.holistics.io/docs/job-queue-system/multiple_queue.png" width="500" height="500"    />


## Default slots for specific job queues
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
    <td>20</td>
    <td>1. Create/Update Custom Field
    <br/>2. Refresh Models and Dependant Models
    </td>
  </tr>
  <tr>
    <td>Adhoc Query</td>
    <td>5</td>
    <td>1. Adhoc SQL executions
      <br/>2. Dataset explorations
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
    <td>15</td>
    <td>Execute report/widget</td>
  </tr>
  <tr>
    <td>Prefetch</td>
    <td>12</td>
    <td>1. Prefetch Filter Cache <br/>2. Preload Dashboard  </td>
  </tr>
  <tr>
    <td>Preview</td>
    <td>3</td>
    <td>1. Validate Data Import <br/>2. Preview Report/Query (Holistics Version &lt; 3.0)</td>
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
    <td>Data Source</td>
    <td>15</td>
    <td>1. Test Data Source connection
      <br/>2. Synchronize database schema
    </td>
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

## Monitoring
:::info
To monitor your Holistics Jobs and Job Workers in real-time, please head to [**Job Monitoring**](job-monitoring).
:::
