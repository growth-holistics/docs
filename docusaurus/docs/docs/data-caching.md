---
title: "Caching Mechanism (Cache)"
---

## How Holistics cache data

Holistics works by connecting directly to your SQL database instead of storing your raw data on our own server. When you access a report, Holsitics send report SQL query to the database, wait for the results and visualize them to the end users.

![](https://cdn.holistics.io/docs/readme/74230d3-c9092f9-Holistics_Cache.png)

1. Each Holistics widget will send a specific SQL query to your database
2. After your database returns the results to Holistics, we will cache that result. The duration of this cache is configurable (min 10 minutes, and can be configured). The generated SQL query is the cache key.
3. If within that cache duration, another user visit the same dashboard with the same set of filter values (ie same SQL query generated) - Holistics will intelligently retrieve the results of that query from our cache instead of sending a fresh query to your database
4. What this means is that the data sent to the subsequent users will only be as fresh as the time the first user access the data.
5. Even so, the subsequent user can choose to force reload, or change the filter parameters and Holistics will send a new query to your database.


<!-- While this ensures that your data **always sits securely in your ecosystem** (as shared in [Data Security](data-security.md) section), there are a few caveats:

- The report's loading time will largely **depend on your database's performance** and the complexity of the query. If the database or the query are not optimized, it will take more time to run.
- The loading time also depends on the **size** of the resultset, as Holistics needs to process them.

To speed up report loading time, we have auto-enabled **Caching**. When users open a report, instead of running a fresh query against your database, Holistics will fetch the **aggregated result set** from a cache server. -->


<!-- This approach brings a few benefits:
- **Reducing waiting time** for the report viewers
- **Reducing loads on customers' databases** since Holistics does not need to repeatedly send queries to the databases. -->

You can specify **Caching Duration** to control how long your result sets are stored in Holistics's cache server before expiring.

![](https://cdn.holistics.io/docs/v3/data-caching/cache-settings.png)

Adjusting this parameter means balancing your needs for **real-time data** and **report performance**:
- **Short cache duration** gives you fresher data. But the cache expires faster. Users may occasionally suffer long loading time if the cache already expired.
- **Long cache duration** yields shorter report loading time, but might give **stale data**.


## Enable Caching

In reports/dashboards, Cache Settings can be accessed from the Refresh button or report Preferences:

![](https://cdn.holistics.io/docs/readme/45037db-08a97ce-cache_settings.png)



![](https://cdn.holistics.io/docs/readme/47717a2-8cb97b3-preferences.png)

In the Cache Settings UI, you can configure:
**Caching Duration:** how long the data will be cached. After the specified time period, the cache will expire and is cleaned from Holistics's cache server.

Please note that currently, the caching
  * Cannot be disabled
  * The minimum interval is 10 minutes and cannot be set lower.

<!-- ## Auto Preload

If you expect a lot of your users to read a report at a certain time (for example at around 8:00 AM when they go to work), you can set a schedule to "preload" the report automatically to improve report loading time.

If you set **Auto Preload** to run at 7:45 AM, the report query will be run at that time and the result set is cached. At 8:00 AM when users open the report, the result set will be ready to be fetched from the cache server.

![](https://cdn.holistics.io/docs/readme/b00c1ff-55efe2a-Screen_Shot_2018-08-02_at_5.02.44_PM.png)

It is possible to set multiple preloading schedules in **Additional Preloads** section:

![](https://cdn.holistics.io/docs/readme/dfe04ef-5d44147-Screen_Shot_2018-08-02_at_4.38.00_PM.png) -->

## FAQs

### Is the cache invalid when I change filter values?

**Question:** I notice that data caching is not very useful when you have filters in the widget/report. As soon as you change filter value query is running over and you have to wait again. What can we do here?

**Answer:**
When the filter value changes, the underlying query changed thus invalidated the cache. 
What we can suggest is that you can use our [Transform Model](transform-models.md)  functionality to build pre-aggregated tables, so that the queries will only query a small aggregated result set instead of scanning the entire raw tables.
