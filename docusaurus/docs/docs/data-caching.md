---
title: "Caching mechanism (cache)"
sidebar_label: "Data Caching"
description: "Optimize your query performance and reduce costs with Holistics' data caching feature. Learn how to manage caching settings for efficient data management and analysis."
image: "https://cdn.holistics.io/docs/cache/cache1.png"
---
## Introduction 

As users access reports (widgets), Holistics stores the data that's returned by queries in a cache. That way, if user interaction with the report results in a query that's already been issued, Holistics can try to read the data from the cache. 

Query caching can optimize the performance of your dashboard when avoiding running the query against the database to get fresh query results. This can also reduce cost by reducing the overall number of queries.

## How Holistics cache data

Holistics works by connecting directly to your SQL database instead of storing your raw data on our own server. When you open or access a report with specific filter parameters, Holistics will send report SQL query to the database, wait for the results and visualize them to the end users.

<img alt="Cache Mechanism" title="" src="https://cdn.holistics.io/docs/cache/cache1.png" width="844" height="328" />

1. Behind the scenes, once the query is sent to the database, the result of that query is cached.
  The duration of this cache is configurable (min 10 minutes, and can be configured). The generated SQL query is the cache key.

  In short, the cache is generated on-demand. It means when someone **first** visits the dashboard,  each widget’s result will be cached separately.
    
2. When a new query is executed, the cache is checked to see if the query is similar to the previous run. All filters and row limits must be the same for the cached data to be used. 
- *If the query has been executed before* and within cache duration, the results will be retrieved from the Holistics cache instead of sending a fresh query to your database.
- *Otherwise*, Holistics runs the query against the database to get fresh database results (and those results are then cached).

    
<img alt="Cache Mechanism" title="" src="https://cdn.holistics.io/docs/cache/cache2.png" width="697" height="347" />

What this means is that the data sent to the subsequent users will only be as fresh as the time the first user access the data. Even so, the subsequent user can choose to force reload or change the filter parameters and Holistics will send a new query to your database.

> **Note that**: When a **filter** is applied to the dashboard, a **new query** will be generated (based on the **WHERE** clause).
>

## Cache Duration

You can specify **Caching Duration** to control how long your result sets are stored in Holistics's cache server before expiring. After the specified time period, the cache will expire and is cleaned from Holistics's cache server.

In reports/dashboards, you can configure Cache Duration in the Cache Settings UI, which can be accessed from the Refresh button or Report/Dashboard Preferences.

<img alt="Cache Duration" title="" src="https://cdn.holistics.io/docs/cache/cache_duration.jpg" width="1710" height="1019" />

Adjusting this parameter means balancing your needs for **performance** (or **cost**) and **data freshness:** 

- **Short cache duration** gives you fresher data. But the cache expires faster. Users may occasionally suffer a long loading time if the cache already expired. This may also increase the cost (Query-run consumption) due to more queries will be sent to the database.
- **Long cache duration** yields shorter report loading time, but might give **stale data**.

:::info NOTES
- Caching cannot be disabled
- The minimum interval is 10 minutes and cannot be set lower
- To build real-time dashboards, see this [section below](#real-time-dashboards)
- Updating the Cache Duration only affects **future** cache entries (see [FAQ](#i-have-updated-the-cache-duration-but-it-isnt-effective))
:::

<!--## Enable Caching

In reports/dashboards, Cache Settings can be accessed from the Refresh button or report Preferences:

<img alt="" title="" src="https://cdn.holistics.io/docs/readme/45037db-08a97ce-cache_settings.png" width="455" height="161" />



<img alt="" title="" src="https://cdn.holistics.io/docs/readme/47717a2-8cb97b3-preferences.png" width="379" height="104" />

In the Cache Settings UI, you can configure:
**Caching Duration:** how long the data will be cached. After the specified time period, the cache will expire and is cleaned from Holistics's cache server.

Please note that currently, the caching
  * Cannot be disabled
  * The minimum interval is 10 minutes and cannot be set lower.--->

<!-- ## Auto Preload

If you expect a lot of your users to read a report at a certain time (for example at around 8:00 AM when they go to work), you can set a schedule to "preload" the report automatically to improve report loading time.

If you set **Auto Preload** to run at 7:45 AM, the report query will be run at that time and the result set is cached. At 8:00 AM when users open the report, the result set will be ready to be fetched from the cache server.

<img alt="" title="" src="https://cdn.holistics.io/docs/readme/b00c1ff-55efe2a-Screen_Shot_2018-08-02_at_5.02.44_PM.png" width="669" height="104" />

It is possible to set multiple preloading schedules in **Additional Preloads** section:

<img alt="" title="" src="https://cdn.holistics.io/docs/readme/dfe04ef-5d44147-Screen_Shot_2018-08-02_at_4.38.00_PM.png" width="662" height="279" /> -->

## Walkthrough an example

Say that you have dashboard A with 8 charts (widgets) and no cached data. The cache duration is set to be 24 hours.

<img alt="Cache Example" title="" src="https://cdn.holistics.io/docs/cache/example.png" width="1157" height="679" />

- The first time you open the dashboard (with no cache), all widgets will be run for the first time. That means:
    - 8 queries will be sent to your SQL database for processing.
    - Each widget's result will also be cached (for 24 hours).
- If you refresh the dashboard right after: Since the data is already in the cache, no new queries will be sent to your database.

<img alt="Cache Example" title="" src="https://cdn.holistics.io/docs/cache/dashboard_filters.gif" width="1280" height="720" />

- Now, if John visits the **dashboard** and modifies **with filter A** (for i.e: filter "Country = Vietnam”) at 9:00 am.
    - Since there are no existing caches for the new queries, the new queries will be sent to your database for processing
    - These new result sets will also be cached by Holistics (for 24 hours).
    - The cache would expire at 9:00 am the next day.
    - During this time, anyone who visits this **dashboard A and uses the same filter A** will see the cached data, no new queries will be sent to your database.
- Next, Amy visits **dashboard A with filter C** at 10:00 am.
    - This doesn't use the cached data, because she uses a different filter value.
    - Now, a query is triggered, the result is cached from 10 am -> 10 am the next day

To summarize, the cached data is generated on-demand when the 1st user visits the dashboard, then the countdown starts from this moment.

Vice versa, if no one visits the dashboard, then there's no cached data for that dashboard.

## Forcing reload from the database 

In reports/dashboards, when clicking on the Refresh button, end-users will see the time when that query was last updated (the time when the current result was cached). Clicking on the `Refresh Now` will manually rerun the query and override the cached result with the new result.

<img alt="Refresh Cache" title="" src="https://cdn.holistics.io/docs/cache/refresh_cache.png" width="806" height="186" />

## Clear all cache of a database
You can use [Data Sources' Bust Exploration Cache API](/api/v2/reference/data-sources-bust-exploration-cache) to clear all cache of a data source.

## Real-time dashboards
To build dashboards that query fresh data every time end-users visit, add a `now` time filter to the dashboard visualizations:

<img alt="modeling-matches-filter" title="modeling-matches-filter" src="https://cdn.holistics.io/product/modeling-matches-filter-20240917-288.png" width="270" height="247" />

<br />
<br />

When using `now` syntax, each query is still cached. But because the query is different every time, the cache isn't shared between different visits. [Learn more](/docs/datetimes/relative-dates#caching-implications)

:::info Note
If you add the time filter as a dashboard filter, make sure it is [applied](/docs/filters/date-filters#mapping-a-date-filter) to all visualizations.
:::

## FAQs

### Is the cache invalidated when I change filter values?

**Question:** I notice that data caching is not very useful when you have filters in the widget/report. As soon as you change filter value query is running over and you have to wait again. What can we do here?

**Answer:**
When the filter value changes, the underlying query changed thus invalidated the cache.
What we can suggest is that you can use our [Query Model](/docs/query-models) functionality to build pre-aggregated tables, so that the queries will only query a small aggregated result set instead of scanning the entire raw tables.

### How long is the list of filter options cached?

Holistics fetches up to 100k distinct values for a [field filter](/docs/filters/field-filters#holistics-will-fetch-100k-distinct-values-of-the-filter-and-cache-them-for-8-hours) and caches that dropdown list for 8 hours. After 8 hours, the list of selectable options is refreshed the next time the filter loads. (Changing the selected filter value still triggers a new query, as described above.)

### How does caching work with relative date syntax?
Please refer to this [doc](/docs/datetimes/relative-dates#caching-implications).

### Is the cache invalidated when I explore/edit the widget? 

**Question:** I view Dashboard Widget A (the query gets sent to cache). After I click on Explore/Edit on Widget A, will this first run of the initial widget load be fetched from cache?

**Answer**: When exploring/editing, we are applying an upper limit of 100k rows. The limit is meant to make the preview faster. But it results in different queries when in view mode (no limit) and edit/explore mode (100k).

### What happens if my source table changes everyday, but my cache duration is set to 2 days?

If your dashboard is in cache duration, and your dashboard viewers **do not create modifications that cause new queries to be generated** (like changing a filter, or adding new fields into the report, etc.), Holistics will use the cached query result instead of sending a fresh query to your database. 

### I have updated the Cache Duration but it isn't effective
Updating the Cache Duration only affects **future** cache entries. It does not modify or invalidate existing cache entries.

You can either _wait_ until the existing cache entries expire, or _forcefully clear_ them by [refreshing individual dashboards](#forcing-reload-from-the-database) or [clearing cache of a whole data source](#clear-all-cache-of-a-database).