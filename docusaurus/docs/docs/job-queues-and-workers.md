---
title: "Job Queue System and Workers"
description: "This document talks about Holistics Job Queue System: How we processes requests whenever users open a dashboard"
---

## What is a Worker/Concurrent Worker?

A worker (or concurrent worker) is an actor that actively processes jobs pushed into the queue. It sequentially handles jobs in the queue, with an available worker picking up the next job and processing it. Upon completion, the worker releases the job and proceeds to the next one.

![](https://cdn.holistics.io/docs/job-queue-system/concurrent-intro.png)

### How does it work?

In Holistics, when a user opens a report, we construct an SQL query sent to the customer's data warehouse, wait for it to finish, and visualize the results.

Since the analytical SQL queries take time (seconds to minutes), it is usually not a good idea to handle this using synchronous web requests. A more scalable solution is to use a *background job queue system.*

A typical flow would look like:

1. When a user views a report, a job is created and pushed into a job queue.
2. A worker picks up the job, constructs the SQL queries, and then runs them against the customer’s data warehouse
3. Once the query is finished, the result set is visualized and presented to the user’s browser.

![](https://cdn.holistics.io/docs/job-queue-system/high-level.png)

**What kind of actions will create a job?**

Usually actions that involve running a SQL against the customer’s data warehouse:

- Users viewing dashboards
- Email schedules triggered
- Etc.

### Why are Concurrent Workers important?

In an extreme scenario, with 20 users accessing 100 charts simultaneously, the Holistics application, without control, would generate 2000 database queries to the customers' database, potentially causing a crash, especially for a production database.

Holistics workers actively manage concurrent database queries by limiting the customer to 5 workers. This ensures that no more than 5 queries run simultaneously, with others queued up.

Therefore, increasing Concurrent Workers improves the querying process for both you and your customers. As your business scales, being charged based on Concurrent Workers is more cost-effective than the number of visualizations processed.

## Job Queues

### Life Cycle of a Job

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

### Type of Job Queues

_Each Holistics customer has their job queue and workers_. This ensures one customer overloading the job queue will have zero to little effect on other customers’ systems.

Furthermore, depending on the nature of the job, it will be classified into different queues (or pools). For example, a **Report job** runs in a different queue than a **Data Transform job.**

<img src="https://cdn.holistics.io/docs/job-queue-system/multiple_queue.png" width="500" height="500"    />

### Default slots for specific job queues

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

If you want to enable our Embedded Analytics feature, please refer to our doc about [Embedded Analytics](/docs/embedded-analytics/index.md)for more information.

Your account’s configuration might be different from the default above. Please contact us by sending an email to [support@holistics.io](mailto:support@holistics.io) to find out your current setup.

Do note that the Embedded Analytics feature utilizes a special type of worker called Embed Worker. They are separate and can be manually adjusted from the Embed Analytics Manager.

### Monitoring

:::info
To monitor your Holistics Jobs and Job Workers in real-time, please head to [**Job Monitoring**](job-monitoring).
:::

## FAQs

### Can we reallocate some or all of the internal workers to be embedded workers?

Our core business model revolves around **internal self-service analytics**, with embedded analytics serving as a complementary add-on. We **have not**, from a commercial perspective, **accommodated** the transfer of workers or focused on supporting embedded dashboards.

Additionally, you can also configure up to 8 concurrent workers for your embedded dashboards on your current plan. This can be a practical way for you to assess their effectiveness. By doing so, you'll ensure sufficient spare capacity, preventing customers from waiting for workers to be freed up when using the dashboard concurrently.

### How much time will it take to process these queries?

Outside of concurrency, our workers typically **do not act as the bottleneck** for data loading time, with negligible impact. They do not process or compute any data; instead, they wait for your query results to be returned from your database before visualizing it in your browser.

The processing time for these queries depends on your database's performance and the query's complexity, cost, or runtime.

For long-running queries, Holistics enables you to set up materialized views to automatically persist the query results (Transform Model) physically in your data warehouse. This feature speeds up query time, allowing users to access results from the physical table when querying a dataset or dashboard with the persisted model, rather than running the query at the time of access.

:::info
You can get real-time data on how your jobs are performing within the Holistics app.
:::
