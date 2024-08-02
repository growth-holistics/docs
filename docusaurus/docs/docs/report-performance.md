---
title: Troubleshoot slow reports
description: "Learn how to improve your dashboard's performance in Holistics"
---

Are you experiencing performance problems with your Holistics dashboards?

This post explains potential reasons why your dashboards might take a long time to load, and what can you do about it.

## What happens when you open a report

:::tip Note

If the query result is [cached](/docs/data-caching#cache-duration), step 2 to 5 of this flow **would not be executed**.
:::

When a user opens a report in Holistics, it will typically go through these steps:

1. **Pre-Query Processing:** Pre-query processing tasks like parsing the modeling layer, applying permission rules, building the query plan, etc. 
2. **Job Queuing:** A new job is pushed into the Job Queue, waiting for the next available worker.
3. **Query Execution:** SQL query is executed against the customer’s Data Warehouse.
4. **Transfer the result set to Holistics server:** Once the query finishes, the result set is transferred to Holistics servers. 
5. **Post-Query Processing:** Once the query is finished, the result set then goes through additional processing, mainly consisting of caching operations.
6. **Transfer the result set to user’s browser:** The result set (or a part of it) is transferred to the user’s browser.
7. **Visualize the result set on user's browser:** The visualizations are rendered from the result set on the user's browser. 


<img alt="" title="" src="https://cdn.holistics.io/docs/report-performance/01.png" width="10188" height="4208" />


Understanding the above process will help us pinpoint the bottlenecks and factors that cause performance problems with your reports. It is important to determine which steps are causing the problem, then troubleshoot the underlying issues.

Below are common factors that contribute to the long execution time of a Holistics report.

## Common reasons that make your report job slow


### Job waiting in the Queue for a long time

Holistics uses a [job queue system](/docs/job-queues-and-workers) to manage incoming report requests. There is a finite number of workers (to process jobs) in a queue.

As a result, if there are many jobs filing to the system at the same time (more than your current job queue size can handle), new jobs will likely wait for a long time to be processed.

<img alt="" title="" src="https://cdn.holistics.io/job-queue-management/job-queue-indicator.png" width="2136" height="564" />

To troubleshoot, go to your [Jobs Monitoring](/docs/job-monitoring) dashboard and use the [Status Filter](/docs/job-monitoring#job-status-filter). `All unfinished statuses` and check the jobs which fall under that category.


:::info 

 **All unfinished statuses** filter includes jobs that have one of these statuses:

- Pending
- Starting
- Running

:::

See [Life Cycle of a Job](job-queues-and-workers#life-cycle-of-a-job) for more info about Job statuses.


### Query taking a long time to run on your database

Holistics doesn’t store or process your raw data. Instead, for every report request, Holistics generates a SQL query and run them against your data warehouse. This means that your report’s performance depends on how fast/slow your data warehouse runs the SQL query. 

Based on our experience, this step usually **takes the most time** in the report execution.

**What are possible reasons for a long-running query?**

- Complex SQL queries (usually involve many joins)
- Querying tables with a large amount of records
- Your database is experiencing a high workload.
- Show-rows-with-no-data is enabled
    
    ⇒ Enabling this option may slow down report performance because Holistics needs to **execute additional queries** to display rows with no corresponding data.

**How can I troubleshoot this issue?**

Head over to [Investigate and troubleshoot data warehouse issues](investigate-and-troubleshoot-dw-issues) for detailed instructions on how to deal with this issue.

<!-- - Check the executed query of the report, run them through profiling tools (“EXPLAIN” or “ANALYZE” query) to see the complexity breakdown.
- Check if underlying data tables contain a lot of records.
- Check the workload of your data warehouse’s servers at the time of execution.
    - Some helpful metrics:
        - CPU usage
        - Memory usage
        - Database locks (amount, duration) -->

### Result set taking a long time to transfer from your database to Holistics servers or from Holistics servers to your browser

Because Holistics is a cloud-based solution, there will be some over-the-network transferring of data between these servers: Your data warehouse → Holistics servers → End user’s browsers.

A high latency network (usually due to long distances) will add to the report loading time. The problem is made worse when the query’s result set contains a large number of records.

**How can I troubleshoot this issue?**

- Check the number of records returned from the query’s result set.
- Check and compare your DW server’s locations with Holistics’ server location and end user’s location. If you believe this is the problem, consider [migrating to another region](https://docs.holistics.io/docs/data-centers#migrating-to-another-region).

### Additional overheads in pre-processing and post-processing on Holistics’ side

Because Holistics is a **Business Intelligence** tool with complex business and visualization logic involved, it requires some additional processing such as:

- Data Access Control
- Resolving row-level/column-level permissions
- Timezone check and shifting logic
- For special visualizations like Period-over-Period or Metric Sheet, extra logic is appended to the query plan
- etc.

Because of these operations, Holistics may appear to be not as fast as other (more) simplistic SQL/querying tools whose features are limited to only executing queries and displaying the raw queries’ results. However, they are crucial for Holistics to serve as a dynamic, powerful, and all-round **Business Intelligence** application.  

Nevertheless, Holistics team does not take this for granted. We acknowledge the performance overhead as a trade-off and are constantly working to enhance the experience.


<!-- https://holistics.slack.com/archives/CUVFL836F/p1687333707408429
### Common issues when using CASE-WHEN

#### Redundant CASE-WHEN in dimension
When using **`CASE-WHEN`** clause to convert a field for display purposes, such as converting **`public`** to **`external viewer`** :

```jsx
dimension role {
	label: 'Role'
	type: 'text'
	definition: @sql
		case
			when {{ #SOURCE.role }} = 'user' then 'viewer'
			when {{ #SOURCE.role }} = 'public' then 'external viewer'
			else {{ #SOURCE.role }}
		end;
}
```

It’s important to consider its impact on your dashboard performance. The clause runs every time the field is used, including when a **`user_role`** filter is applied to all widgets. This can potentially slow down the dashboard.
#### Incorrect filter set-up
When using **`CASE-WHEN`**, always double-check the filter set-up and ensure that it accurately reflects the desired conditions.

Consider the <a href="/docs/report-performance#redundant-case-when-in-dimension"> provided example above </a>, where the **`user_role`** is converted from **`public`** to **`external user`**, avoid mistakenly setting the filter as **`user_role == "public"`** instead of **`user_role == "external user"`**. This prevents unnecessary field display and potential slowdown of the dashboard.
-->

## What should I do next?

- Consult the [Best Practices to improve Reporting Performance](/guides/optimize-holistics-reporting-performance)
- Check out the available [Job Controls](/docs/jobs/job-controls)
- If you have applied all of our best practices but are still unsatisfied with the performance, please help us:
    - Collect jobs that you find underperforming on the [Job Monitoring page](/docs/job-monitoring).
    - Then, share it with us via support@holistics.io with [these details](/guides/jobs/slow-jobs-support). Our Support team is happy to assist you with your case.
