---
title: Report Running Mechanism
description: "Learn the mechanism behind running a report"
---

## What happens when you open a report?

When a user opens a report (a chart) in Holistics, it will typically go through these steps:

1. **Pre-Query Processing:** Pre-query processing tasks like parsing the modeling layer, applying permission rules, building the query plan, etc. 
2. **Job Queuing:** A new job is pushed into the Job Queue, waiting for the next available worker.
3. **Query Execution:** SQL query is executed against the customer’s Data Warehouse.
4. **Transfer the result set to Holistics server:** Once the query finishes, the result set is transferred to Holistics servers. 
5. **Post-Query Processing:** Once the query is finished, the result set then goes through additional processing, mainly consisting of caching operations.
6. **Transfer the result set to user’s browser:** The result set (or a part of it) is transferred to the user’s browser.
7. **Visualize the result set on user's browser:** The visualizations are rendered from the result set on the user's browser. 

<img alt="" title="" src="https://cdn.holistics.io/docs/report-performance/01.png" width="10188" height="4208" />

:::tip Note
If the query result is [cached](/docs/data-caching#cache-duration), step 2 to 5 of this flow **would not be executed**.
:::


Understanding the above process will help us pinpoint the bottlenecks and factors that cause performance problems with your reports. It is important to determine which steps are causing the problem, then troubleshoot the underlying issues.

## Can Holistics work with large volumes of data?

To answer this question, let's look at this _simplified_ flow of a **single Report execution**:
<img alt="" title="" src="https://cdn.holistics.io/docs/report-performance/simplified-report-execution.png" width="4380" height="1929" />

* Holistics does not have any constraint on the amount of data on your Data Warehouse.
    * Your Data Warehouse can have billions of rows or more, per its own capacity and capabilities.
    * **Thus, Holistics can technically work with any amount of data on the Data Warehouse.**
* In the SQL execution step:
    * **Holistics only fetches 1 million rows (at maximum) from the SQL _result_.**
        * To learn more about this limit, please refer to the [Default Limits](/docs/default-configurations#data-exploration--export)
        * To reduce the default limit to better control report performance, go to Admin Settings -> Visualization -> Default Records Limit
    * The speed of this step depends mostly on the speed of your Data Warehouse.
* When fetching data from Holistics Worker to the browser:
    * For table-like visualizations (e.g. Data Table, Pivot Table):
        * Holistics automatically apply pagination where applicable, so that it efficiently fetches and renders necessary data only.
    * For non-table visualizations (e.g. Column Chart, Pie Chart):
        * It can get slower when there are more data points to visualize (e.g. > 10K rows/data points), as it negatively affects the browser performance.
        * In general, having fewer data points in charts will make them faster and more usable/readable to end-users.
