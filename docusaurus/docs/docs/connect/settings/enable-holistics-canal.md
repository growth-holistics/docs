---
title: "Enable Canal Engine"
id: enable-holistics-canal
description: "Enable Canal - Fast Connector and Caching Engine - for your Data Connection"
---

import StickyTable from "react-sticky-table-thead"

:::tip Open Beta
Holistics Canal is now in Open Beta!

If you are interested, please fill in this [form](https://form.jotform.com/230511857392457/prefill/66fcc4dc303765e102d717984267) and we will try to notify you with our new updates!
P.S. Make sure to mention the Database type that you would like Canal to support next. :wink:
:::

:::tip Knowledge Checkpoint
<<<<<<< HEAD
To learn about **Holistics Canal**, please head to this [doc](/docs/performance/canal-engine.md).
=======
To learn about **Holistics Canal**, please head to this [doc](/docs/performance/canal-engine).
>>>>>>> master
:::

## Supported Databases
<StickyTable style={{ width:'100%' }}>
  <table>
    <thead style={{ background: "#009F6F", color: "white" }}>
      <tr>
        <th>&nbsp;</th>
        <th style={{ 'min-width': 150 }}>PostgreSQL</th>
        <th style={{ 'min-width': 150 }}>Redshift</th>
        <th style={{ 'min-width': 150 }}>BigQuery</th>
        <th style={{ 'min-width': 150 }}>Snowflake</th>
        <th style={{ 'min-width': 150 }}>Mysql</th>
        <th style={{ 'min-width': 150 }}>Amazon Athena</th>
        <th style={{ 'min-width': 150 }}>Microsoft SQL Server</th>
        <th style={{ 'min-width': 150 }}>ClickHouse</th>
        <th style={{ 'min-width': 150 }}>Motherduck</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><b>Status</b></td>
        <td>✅ Stable</td>
        <td>✅ Stable</td>
        <td>✅ Stable</td>
        <td>✅ Stable</td>
        <td>️🆕 Beta</td>
        <td>✅ Stable</td>
        <td>✅ Stable</td>
        <td>🆕 Beta</td>
        <td>🆕 Beta</td>
      </tr>
      <tr>
        <td><b>Officially Supported Version</b></td>
        <td>PostgreSQL &gt;= 12<br/>(not end-of-life)</td>
        <td></td>
        <td></td>
        <td></td>
        <td>Mysql 8.0, 8.4, 9.1<br/>(not end-of-life)</td>
        <td></td>
        <td>SQL Server 2016 or later<br/>(not end-of-life)</td>
        <td>See ClickHouse's<br/><a href="https://github.com/ClickHouse/ClickHouse/blob/master/SECURITY.md" target="_blank">Supported Versions</a></td>
        <td></td>
      </tr>
      <tr>
        <td><b>Connection Pooling</b></td>
        <td>✅ Yes</td>
        <td>✅ Yes</td>
        <td>✅ Yes</td>
        <td>✅ Yes</td>
        <td>✅ Yes</td>
        <td>✅ Yes</td>
        <td>✅ Yes</td>
        <td>✅ Yes</td>
        <td>✅ Yes</td>
      </tr>
      <tr>
        <td><b>Parallel Download</b></td>
        <td>❌ No</td>
        <td>❌ No</td>
        <td>❌ No</td>
        <td>✅ Yes</td>
        <td>❌ No</td>
        <td>❌ No</td>
        <td>❌ No</td>
        <td>❌ No</td>
        <td>❌ No</td>
      </tr>
    </tbody>
  </table>
</StickyTable>

### Sub-features

#### Connection Pooling
When a "canal" (or connection) has been constructed between Holistics and your Data Warehouse, Holistics will try to re-use that same connection for multiple queries.
[Learn more](/docs/performance/canal-engine#connection-pooling)

#### Parallel Download
Some databases provide a mechanism to download the result of a single query in multiple parts in parallel.  
Note that this feature typically only makes a difference when your resultset has more than 5,000 rows.

## Notes
:::caution Important Notes
Please make sure to read through these notes before enabling Holistics Canal.
:::

### Database-specific Notes
#### PostgreSQL and Redshift
* Holistics Canal might still work with PostgreSQL < 12, but it is not guaranteed because PostgreSQL versions below 12 are end-of-life ([ref](https://www.postgresql.org/support/versioning/)).
* See [Number precision](#number-precision) below.
#### BigQuery
* When using Holistics Canal, your BigQuery queries on Holistics will always use [**GoogleSQL**](https://cloud.google.com/bigquery/docs/reference/standard-sql/query-syntax) (formerly known as **StandardSQL**) instead of BigQuery's [legacy syntax](https://cloud.google.com/bigquery/docs/reference/legacy-sql).
* See [Number precision](#number-precision) below.
#### Mysql
* Holistics Canal might still work with older versions like MySQL 5.7, but it is not guaranteed because those versions are end-of-life ([ref](https://www.postgresql.org/support/versioning/)).
    * For example, MySQL 5.7 may typically have TLS/SSL issues.
* See [Number precision](#number-precision) below.
#### SQL Server
* Holisitics Canal might still work with older versions like SQL Server 2014, but it is not guaranteed because those versions are end-of-life ([ref](https://learn.microsoft.com/en-us/sql/sql-server/end-of-support/sql-server-end-of-support-overview?view=sql-server-ver16#lifecycle-dates))
#### ClickHouse
* Holistics Canal connects to ClickHouse using its **native protocol**, which is accessible at **port 9000** (without SSL/TLS) or **port 9440** (with SSL/TLS) [by default](https://clickhouse.com/docs/en/guides/sre/network-ports).
* Holistics Canal does **not** support using [`FORMAT` clause](https://clickhouse.com/docs/en/sql-reference/statements/select/format). Using `FORMAT` clause in your queries would result in errors.
#### Motherduck
* Motherduck Data Sources **always** use Canal
* Unsupported data types:
  * UNION
  * BIT
  * VARINT
  * UHUGEINT
* See [Number precision](#number-precision) below.

#### Unsupported Databases:
* If you are using another database that is [supported by Holistics](/docs/connect/databases-supported) but has not been supported by Holistics **Canal**, please let us know via this [form](https://form.jotform.com/230511857392457/prefill/66fcc4dc303765e102d717984267).

### Data Type Handling
#### Goals
The Goals of Canal Data Type Handling are:
* **Precise**: Data precision should be preserved as much as possible.
* **Consumable**: The data must be adequately readable by end-users and processible by Holistics post-processing.
* **Efficient**: The data must be stored and processed in efficient data structures so that they are fast to retrieve and process.

With the above goals in mind, below are some special data type handlings in Canal:

#### Number precision
* **Floats**: Canal supports **upto 64-bit** floating-point numbers.
* **Decimals**: For the "decimal" or "numeric" data types that have a fixed/arbitrary precision (non-floating precision), Canal supports **upto decimal(38, 9)**.
  * For **PostgreSQL** and **Redshift**:
    * This means that a decimal number can only have upto 38 digits, including 29 whole digits and 9 fractional digits.
      * Numbers that have more than 29 whole digits _will raise an error_ in Canal.
      * Numbers that have more than 9 fractional digits _will be rounded_ to 9 fractional digits.
  * For **BigQuery**:
    * `BIGDECIMAL` and `BIGNUMERIC` data are _cached_ and _post-processed_ as `text`, meaning they can still be computed on your Data Warehouse and displayed to end-users, but Holistics won't be able to apply visual-level calculations to them.
  * For **Mysql**:
    * **Decimal/Numeric** data with precision **> 38** is _cached_ and _post-processed_ as `text`, meaning it can still be computed on your Data Warehouse and displayed to end-users, but Holistics won't be able to apply visual-level calculations to it.
  * Workarounds for decimals that are larger than `decimal(38, 9)`:
    * Truncate/round to make them smaller: For example, instead of processing in meters, convert your data into kilometers. Canal only operates on the _result_ of your data, so you can still perform big computations first, then convert the result to smaller numbers later before returning the query result.
    * Convert into `text` -> cannot apply numeric calculations but can still display them.
    * Convert into `double` (i.e. 64-bit float) -> lose some precision but can still display and apply numeric calculations.
* For **Motherduck**:
  * **HUGEINT** data is _cached_ and _post-processed_ as `text`, meaning it can still be computed on your Data Warehouse and displayed to end-users, but Holistics won't be able to apply visual-level calculations to it.

#### Time precision
Holistics only process Time and Timestamp/Datetime values in upto **microsecond** precision. Values that have higher precisions will be rounded to microsecond precision.  

We believe that microsecond precision is adequately _precise_ and _efficient_ for most analytical use cases. But please let us know if it does not suit your needs.


### What performance improvement can I expect when enabling Canal?
Canal typically speeds up **Steps 4 and 5** of Holistics [Report/Query Execution](/docs/performance/report-running-mechanism).
* It reduces the time between when **the query is finished** and the time **the result is delivered to the end-users**. In other words, it reduces Holistics **latency** in query executions.
* It does **not** make the Data Warehouse execute a query faster.
  * To optimize queries, please refer to this [doc](/guides/performance/troubleshooting#d-my-query-takes-too-long-to-run-on-the-data-warehouse).

Below is an example comparison taken from our [Community Post](https://community.holistics.io/t/upcoming-holistics-canal-fast-connector-and-caching-system/2132#benchmarks-15).
Note that the query itself takes < 300ms to run in the database.

<img alt="performance-canal-demo" title="performance-canal-demo" src="https://cdn.holistics.io/product/performance-canal-demo-20241030-352.gif" width="2166" height="1254" />

## How to enable Holistics Canal
First, please register via this [form](https://form.jotform.com/230511857392457/prefill/66fcc4dc303765e102d717984267) and we will enable Holistics Canal in your workspace if applicable.

Then, in your Data Source settings, open **Advanced Holistics Settings**, check **Enable Holistics Canal** (and then **Save** it):
<img alt="performance-enable-holistics-canal" title="performance-enable-holistics-canal" src="https://cdn.holistics.io/product/performance-enable-holistics-canal-20241021-339.png" width="1194" height="1765" style={{ width: '600px' }} />

If you find any issues (typically with "Canal" in the error message), please reach out to Holistics Support.  
In case it's urgent, please
1. Make sure to screenshot the error first
2. Disable Canal on your Data Source
3. Report the error (with screenshot) to Holistics Support

:::info Note
Holistics Canal will be enabled by default in the future when it is stable.
:::
