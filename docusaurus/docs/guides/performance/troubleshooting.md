---
title: 'Performance troubleshooting'
---

:::tip Central Doc
Visit [Performance Optimizations](/guides/performance/optimizations) to see the central doc on Performance.
:::

## A. "my report takes too long to load"
Try to narrow down to symptom B, C, E, F, or G.

## B. "my report takes too long at **pending** status"
<img alt="performance-perf-pending" title="performance-perf-pending" src="https://cdn.holistics.io/product/performance-perf-pending-20241022-342.png" width="1734" height="776" />

<img alt="performance-perf-pending3" title="performance-perf-pending3" src="https://cdn.holistics.io/product/performance-perf-pending3-20241022-345.png" width="1734" height="776" />

### Causes:
* Your Report [job queue](/docs/jobs/queues-and-workers) is overloaded
* And/or this user has reached their [Per-user Report Job Limit](/docs/jobs/job-controls#limit-number-of-report-jobs-run-per-user)
### Resolution:
1. Validate the cause using [Blocked Jobs Analysis](https://community.holistics.io/t/closed-beta-job-performance-analytics-dashboard/1793/3) of Job Performance Analytics
2. Possible optimizations:
    * Optimize slow Jobs (see symptom C) to free up Report workers
    * [Disable Dashboard Auto-run](/docs/dashboards/settings#disable-dashboard-auto-run)
    * Increase the [Per-user Report Job Limit](/docs/jobs/job-controls#limit-number-of-report-jobs-run-per-user)
    * Request to [increase your Report Workers](/docs/jobs/job-controls#increase-your-default-slots-for-specific-job-queues)
    * Adjust [Unused Job Timeout](/docs/jobs/job-controls#automatically-cancel-unused-jobs)

## C. "my report takes too long at **running query...** status"
<img alt="performance-perf-running" title="performance-perf-running" src="https://cdn.holistics.io/product/performance-perf-running-20241022-344.png" width="1734" height="776" />

### Causes:
#### Without Holistics Canal
* The query execution is taking long on your Data Warehouse
    -> Go to section D
* And/or the query result is too big and hence it is slow to fetch the result to Holistics -> Try to
    * [Migrate to a Holistics Data Center](/docs/security-compliance/data-centers#migrating-to-another-region) that is physically closer to your Data Warehouse
    * [Reduce the number of data points](/guides/performance/optimize-reporting-performance#reduce-the-number-of-data-points-on-a-report)
    * [Enable Holistics Canal](/docs/connect/settings/enable-holistics-canal)

#### With Holistics Canal
* The query execution is taking long on your Data Warehouse
    -> Go to section D
### Notes:
* How to validate the cause?
    * Compare Holistics Job Logs against your Data Warehouse logs. (Holistics Job Logs are accessible in [Job Monitoring page](/docs/monitoring/job-monitoring#monitoring-jobs))
    * Compare against the execution/query plan on the Data Warehouse (e.g. using `EXPLAIN ANALYZE`). [Learn more](/docs/performance/troubleshoot-data-warehouse#run-explain-analyze-on-slowsuspected-queries)
    * Try downloading the data from the Data Warehouse console and time the download

## D. "my query takes too long to run on the data warehouse"
### Causes:
* The query is costly/complex and hence it is slow by itself
    * -> Check the execution/query plan on the Data Warehouse (e.g. using `EXPLAIN ANALYZE`). [Learn more](/docs/performance/troubleshoot-data-warehouse#run-explain-analyze-on-slowsuspected-queries)
    * Possible optimizations:
      * Pre-aggregate data, either manually or by using Holistics [Aggregate Awareness](/docs/aggregate-awareness/)
      * Use [Query Parameters](/docs/query-parameters) to push down predicates and utilize database indexing more efficiently
      * Persist your query by using [Model Persistence](/docs/query-models#model-persistence) (or database materialized views, dbt persistence, etc.)
      * Add indexes/clustering/partitioning on the Data Warehouse.
* The Data Warehouse is overloaded
    * -> Increase resources (e.g. CPU, Memory) of the Data Warehouse

Head over to [Investigate and troubleshoot data warehouse issues](/docs/performance/troubleshoot-data-warehouse) for detailed instructions on how to deal with this issue.

## E. "my report takes too long at **processing result** status"
<img alt="performance-perf-process-result" title="performance-perf-process-result" src="https://cdn.holistics.io/product/performance-perf-process-result-20241022-346.png" width="1734" height="776" />

### Causes:
* The query result is too big and hence it is slow to cache or render the result in Holistics
### Resolution:
* [Reduce the number of data points](/guides/performance/optimize-reporting-performance#reduce-the-number-of-data-points-on-a-report)
* [Enable Holistics Canal](/docs/connect/settings/enable-holistics-canal)

## F. "my report takes too long at **loading** status"
<img alt="performance-perf-loading" title="performance-perf-loading" src="https://cdn.holistics.io/product/performance-perf-loading-20241022-341.png" width="1734" height="776" />

Possible causes:
* Holistics is taking long to perform pre-processing on your report. Usually, this is because your Modeling code is large or complex.
* The browser is taking long to communicate with Holistics servers, typically because:
    * Of your internet connection
    * You are physically distant from Holistics Data Center -> You can [migrate to a Holistics Data Center](/docs/security-compliance/data-centers#migrating-to-another-region) that is physically closer to you.
    * And/or your Modeling code is large

For the cases where your Modeling code is large or complex, Holistics is continuously improving to make this "Loading" step faster.

In any case, you can reach out to us at support@holistics.io and share with us:
* The URL of the page you are visiting
* The title of the Report or Dashboard that is taking too long at **Loading** status
* The duration of the **Loading** status

## G. "my report takes too long at **fetching result...** status"
<img alt="performance-perf-fetching-result3" title="performance-perf-fetching-result3" src="https://cdn.holistics.io/product/performance-perf-fetching-result3-20241030-351.png" width="1536" height="843" style={{ height: 300, width: 'auto' }} />

:::info Note
This loading status only appears when [Holistics Canal is enabled](/docs/connect/settings/enable-holistics-canal).
:::

### Causes:
* The query result is too big and hence it is slow to fetch the result to Holistics.
### Resolution:
* [Migrate to a Holistics Data Center](/docs/security-compliance/data-centers#migrating-to-another-region) that is physically closer to your Data Warehouse
* [Reduce the number of data points](/guides/performance/optimize-reporting-performance#reduce-the-number-of-data-points-on-a-report)

## "My users complain about performance but i don't know where to start"
Use [Job Performance Analytics](/docs/monitoring/job-monitoring#job-performance-analytics)


## Others
If:
* Your performance issue does not match any symptom above
* Or the suggested solutions do not work for you

Please reach out to Holistics Support, and make sure to include these details, as many as possible:
* The URL of the page where you experienced the issue.
* The duration of the loading time that you experienced, and your expectation of the loading time.
* Screen recordings or screenshots of the issue.
* The steps that you took that led to the issue.
* If a Job is involved, please also follow [Support for slow Jobs](/guides/jobs/slow-jobs-support).
