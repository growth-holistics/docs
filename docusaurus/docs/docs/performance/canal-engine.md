---
title: "Canal engine - High-performance connector and caching engine"
sidebar_label: "Canal engine"
description: "Canal is our high-performance connector and caching engine that provide faster query execution speed"
---

## Introduction
**Canal** is our latest _Connector and Caching Engine_ that provides advanced performance features to your Holistics queries.  

Its responsibility is to **connect to your Data Warehouses**, **trigger queries**, and then **efficiently retrieve the query results** from the Data Warehouses **into Holistics Cache** (aka. "Holistics Data Lake"), making the data readily available for further processing (e.g. rendering on browsers, exporting, etc.).

<img alt="performance-canal-overview" title="performance-canal-overview" src="https://cdn.holistics.io/product/performance-canal-overview-20241021-333.jpg" width="1920" height="665" />

## How to enable Canal

:::tip Open Beta
Holistics Canal is now in Open Beta!

If you are interested, please fill in this [form](https://form.jotform.com/230511857392457/prefill/66fcc4dc303765e102d717984267) and we will try to notify you with our new updates!
P.S. Make sure to mention the Database type that you would like Canal to support next. :wink:
:::

See [Enable Canal](/docs/connect/settings/enable-holistics-canal).

## Technologies

### Data Streaming

<img alt="performance-canal-streaming" title="performance-canal-streaming" src="https://cdn.holistics.io/product/performance-canal-streaming-20241021-334.jpg" width="2048" height="486" />

Canal employs the data “streaming” technique that eliminates lots of overheads and bottlenecks when transferring data.
To be specific, it transfers the result data as small chunks from your Data Warehouse straight into Holistics Data Lake.

With data streaming, there is minimal-to-none overhead during the transfer, thus minimizing the latency between the time when the query is finished on the Data Warehouse and the time the result is visible to end-users.

### Connection Pooling

Upon building Holistics Canal, we have taken the opportunity to implement Connection Pooling as well!  

When a "canal" (or connection) has been constructed between Holistics and your Data Warehouse, Holistics will try to re-use that same connection for multiple queries.  
This effectively cuts down the connection establishment costs (e.g. DNS lookup, Authentication, SSL, etc.) when running multiple queries on the same Data Warehouse, which typically reduces 100-1000ms of latency for every query.

### Golang

The whole Holistics Canal system (including Data Lake) runs on [Golang](https://go.dev/).
This gives many benefits to the system, including:

#### Faster execution

Old Holistics Connector runs on Ruby, which is an interpreted programming language. Compilations only happen during runtime (i.e. Just-in-time compilation). On the other hand, Golang compiles the code ahead of runtime, allowing the runtime to execute faster right from the get-go.

Golang also enables us to use more efficient data structures and make lower-level optimizations in our codes.

#### Better concurrency

Golang can spawn multiple Goroutines working in parallel.

In our illustration, Golang allows us to operate on multiple “currents” at the same time, right in the middle of the flow/streaming:
<img alt="performance-canal-go-parallel" title="performance-canal-go-parallel" src="https://cdn.holistics.io/product/performance-canal-go-parallel-20241021-335.jpg" width="1422" height="747" />

On the other hand, Golang concurrency also allows _sharing memory_ between parallel/concurrent executions, which has also facilitated the Connection Pooling feature mentioned above.

#### Access to better data processing tools and technologies

* Golang has first-class support from major Databases/Data Warehouses. Thus, the Golang database connector libraries are often readily available, more performant, have more features, and have fewer bugs.
* Apache Arrow and Apache Parquet libraries are also very well-maintained in Golang, while they are still pretty primitive in Ruby at this moment.

### Apache Arrow and Apache Parquet

<img alt="performance-canal-arrow-parquet" title="performance-canal-arrow-parquet" src="https://cdn.holistics.io/product/performance-canal-arrow-parquet-20241021-336.jpg" width="1920" height="1277" />

Holistics Canal uses [Apache Arrow](https://arrow.apache.org/) as the data format for transferring data into the Data Lake.
* It avoids the cost of “unloading” and “loading” data (i.e. serialization and deserialization) into and from the Data Lake.
    * For Data Warehouses (e.g. BigQuery and Snowflake) that use columnar storage themselves and provide Apache Arrow as query output format, this can also avoid the cost of “unloading” data from the Data Warehouses.
    <img alt="performance-canal-dw-arrow" title="performance-canal-dw-arrow" src="https://cdn.holistics.io/product/performance-canal-dw-arrow-20241021-337.jpg" width="1920" height="956" />
* It can be seamlessly stored and processed as a **columnar data storage**, enabling fast data analytics and retrieval.
    * Currently, we store the Arrow data as [Apache Parquet](https://parquet.apache.org/) files, which provide storage compression and portability while still being fast enough when queried by Duckdb.

### DuckDB
We use [Duckdb](https://duckdb.org/) as our Cache Query Engine:
* **Features**: Duckdb provides lots of useful querying and analytics [features](https://duckdb.org/why_duckdb.html#feature-rich).
* **Speed**:
    * Duckdb vectorized query execution model allows [high-performance querying](https://duckdb.org/why_duckdb.html#fast) on cached data.
    * Duckdb can output Arrow data, which again is very efficient when transferring to post-processing services.
    <img alt="performance-canal-duckdb" title="performance-canal-duckdb" src="https://cdn.holistics.io/product/performance-canal-duckdb-20241021-338.jpg" width="2048" height="711" />

### Future
As the tools and technologies around Apache Arrow and Duckdb are evolving every day, we can expect to incorporate more features into Holistics and improve Holistics performance even further in the future!

## References
* For a more detailed comparison between Holistics Canal and our previous engine, please check out this [Community Post](https://community.holistics.io/t/upcoming-holistics-canal-fast-connector-and-caching-system/2132).
* To learn more about how Holistics Caching works, please refer to [Caching Mechanism](/docs/data-caching).
