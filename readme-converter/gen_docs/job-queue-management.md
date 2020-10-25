---
title: "Job Queue Management"
id: job-queue-management
---
# Holistics Job Queue Management

This section talks about the Holistics Job Queue system, or how jobs are being distributed and managed from within Holistics.

A job is an operation that is

- Involving interacting with customer database
- Executed in the background to avoid blocking other user actions
- Executed based on schedules

## Job Queues

Our application needs to handle many process long-running operations to perform some business logic (constructing queries from models, copy and load data from source to destination tables, etc.), in which these operations might take from a few seconds to minutes processing time. An operation will be categorized as a job, which will be enqueued into a queue and process asynchronously.

To ensure the performance and stability for both Holistics and the tenant's system, each tenant will have their `own queue`, and the number of jobs running at the same time will be `limited` for each tenant.

Furthermore, depending on the nature of the job, it'll be classified into different queues (or pools). For example, a `report job` runs in a different queue than a data transform job.

### The issue you might encounter when there are too many jobs stuck at Created

Your reports are loading so slow.

Data Imports, Data Transforms, and Schedules cannot run at the exact time that you have set.

## Reasons that cause slow jobs

In general, the issue might happen because:

- Each workspace only has a limited number of concurrent workers/jobs for a specific queue. If you have too many jobs stuck at Created, it might never be queued thus causing the slowness when viewing reports or scheduling an email.
- Slow connection between Holistics and your database
- Too large amount of data needs to be transmitted from customer database to Holistics
- The query itself is slow, which leads to major part of the execution time being occupied by waiting for the customer database to finish executing the query.
- For Data Transform, Data Import and Data Schedule queues, you probably have set the scheduled too close to each other (Run every 10 minutes or 1 hour).

## Default slots for specific job queues

Below is the current list of queues (and their default slots, i.e. number of jobs running concurrently) for each tenant:

- Default: 5
- Filter: 3
- Report: 10
- Prefetch: 2
- Preview: 3
- Export: 10
- Email Schedule: 2
- Data_import: 2
- Data_transform: 2
- Embed: 0 (enable later)
- Validate: 5

Please note that these limitations of your tenant might be slightly different from the list above if we have already increased the concurrent worker for you. If you want to know your default slots for specific job queues, please contact us via [support@holistics.io](mailto:support@holistics.io)

## What to do when encountering slow jobs

### Limit Number of Report Jobs Run Per User

Since the max concurrent jobs are being capped per queue, when a user A purposely or accidentally farms multiple jobs, these jobs quickly take up all the available slots in the queue, causing other users unable to use the system.

To prevent this from happening, admins can set a limit on how many report jobs each user can run **concurrently**. This is done in the Admin, Settings page.

<img src="[https://cdn.holistics.io/docs-images/jobs/user_report_jobs_limit.png](https://cdn.holistics.io/docs-images/jobs/user_report_jobs_limit.png)" />

### Cancel Running Jobs

Some type of jobs are able to be cancelled while running. This is incredibly helpful when a user accidentally farms a long-running job as an available slot in the queue will be wasted.

<img src="[https://cdn.holistics.io/docs-images/jobs/cancel_job.png](https://cdn.holistics.io/docs-images/jobs/cancel_job.png)" />

A running job's ability to be canceled is determined based on the job's `Source type` and `Action`.
Currently, Holistics supports canceling these types of running job:

- **DataTransform**: execute
- **DataImport**: execute
- **EmailSchedule**: execute
- **QueryReport**: execute, preview
- **DashboardWidget**: execute

For `QueryReport` jobs (`execute`, `preview`), there are also `Cancel` buttons in `Report view` and `Report editor`, which share the same effect of cancelling the job from `Jobs monitoring` screen.

<img src="[https://cdn.holistics.io/docs-images/jobs/cancel_query.png](https://cdn.holistics.io/docs-images/jobs/cancel_query.png)" />

### Avoid Running Duplicate Report Query Jobs

If 2 users (A and B) open the same report within short amount of time, there's a high chance a duplicate query will be sent to the system while the first query is still running. This unnecessarily overloads the system, and increases the waiting time of both users.

To avoid this happens, Holistics have a built-in de-duplication mechanism, works as follow:

- Every time a query job is submitted, the query hash is used to look up concurrent running jobs within the last 10 minutes to find the same query currently being executed at customer database
- If found, the job status is set to "already existed" and the job result is routed to the previous running
job with the same query

If the first job already exists and the result is stored in cache, the caching mechanism will kick in. The second query will not be sent at all, and we will use the cached result to serve to user B.

### Cancel Running Queries

While cancelling a running job, Holistics will also try to cancel all job's `running queries` in order to save your database server's resources.

Holistics uses a simple, yet effective mechanism to cancel job's running queries. We includes the job's id as a comment in every query sent to your database server, and uses this information to identify the specific process running the query. Afterwards, Holistics will send a specific query depending on DataSource type (e.g, `pg_cancel_backend` for PostgreSQL) to kill the identified process.

### Increase your default slots for specific job queus

This approach cannot be done from your side since this action will require our support engineer to adjust the queue size. 

If you think that your current default slot (2 concurrent jobs for data transforms for example) is not enough for your operation, please contact us via support@holistics.io and we will process your request.
