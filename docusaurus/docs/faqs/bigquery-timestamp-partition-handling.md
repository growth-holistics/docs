
---
title: "BigQuery: Handling Datetime field and partitioning in Holistics"
---

## Question
I have set the my datetime field `created_date` on BigQuery as partition field. Why filtering this field on Holistics reporting doesn't make use of the partition that has been set on `created_date` on.This results in a full table scan and higher costs per query


## Answer
Because our platform relies on the TIMESTAMP type for precise [Time Zone Handling](https://docs.holistics.io/docs/datetimes/timezones). Storing data in TIMESTAMP ensures that the timestamp works across all time zones and correctly handles things like Daylight Saving Time, and historical changes in time zone (E.g. before 1945, time in Vietnam is offset +08:00 instead of +07:00). As a result, when executing a query in BigQuery, we perform a CAST operation to convert the DATETIME field to a TIMESTAMP field. This is the reason why the executed query cannot make use of the partition on BigQuery.  E.g.


```sql
(CAST ( `fact_transactions`.`created_date` AS TIMESTAMP ) < TIMESTAMP('2024-02-19T00:00:00.000+00:00'))
```

To address this issue, we recommend changing the data type of the 'created_date' field to TIMESTAMP for partitioning instead. By making this change, you can optimize the filtering process and reduce query costs.

