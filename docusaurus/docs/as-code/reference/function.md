---
title: 'AQL Functions Overview'
---

AQL functions are the main building blocks of an AQL expression. **They transform an input into an output based on specified arguments**. They are typically combined using the [AQL pipe operator](/as-code/reference/pipe).

Here are the main function types of AQL:

| Function Type | Purpose |
| --- | --- |
| [Table Functions](/as-code/reference/table-function) | Transform an input table expression into an output table result |
| [Metric Functions](/as-code/reference/metric-function) | Transform an input metric expression into another metric expression |
| [Aggregation Functions](/as-code/reference/aggregator-functions) | Group values of multiple rows into a single summary value. They are equivalent to aggregation functions that SQL supports (SUM, COUNT, AVG, MAX, MIN,...). |
| [Logical Functions](/as-code/reference/logical-functions) | Return value based on some logical conditions such as and, or, not, in, etc. |
| [Time Intelligence Functions](/as-code/reference/time-intelligence-functions) | Process date/time value such as truncating a timestamp or extracting a subfield from a date or time value|
| [Null/Zero Handling Functions](/as-code/reference/null-and-zero-functions) | Make working with null and zero values easier |
| [Miscellaneous Functions](/as-code/reference/miscellaneous-functions) | Other functions that don't fit into the above categories |



### Table Functions
Table functions transform an input table expression into an output table result.

| Function | Syntax | Purpose |
| --- | --- | --- |
| [select](/as-code/reference/select.md)  | `select(table, field)` | Selects the fields to be returned in the query result. |
| [group](/as-code/reference/group.md)  | `group(table, field)` | Groups the result set by the specified field(s). |
| [filter](/as-code/reference/filter.md)  | `filter(table, field)` | Filters and return the results that satisfy the conditions |
| [unique](/as-code/reference/unique.md) | `unique(table, field)` | Returns the unique values of the specified field(s). |


### Metric Functions
Metric functions transform an input metric expression into another metric expression.

| Function | Syntax | Purpose |
| --- | --- | --- |
| [where](/as-code/reference/where) | `where(measure, condition)` | Apply condition(s) to original measure|
| [eval](/as-code/reference/eval) | `eval(measure, metric_function)` | Apply metric function(s) to modify the original measure|
| [exclude, exclude_grains, of_all](/as-code/reference/of_all)  | `exclude_grains(measure, model, dim)`<br /> <br />`of_all(expression, model, dim)`  | Exclude dimension(s) from a measure calculation|
| [dimensionalize](/as-code/reference/dimensionalize) | `dimensionalize(measure, model, dim)` | Choose exact dimension(s) for this measure calculation |
| [with_relationships](/as-code/reference/with-relationships) | `with_relationships(measure, relationship)` | Specifies what existing relationship(s) to used for this measure calculation |
| [exact_period](/as-code/reference/exact-period) | `exact_period(measure, time_dimension, time_range) ` | Returns the same measure calculated in a custom period.|
| [relative_period](/as-code/reference/relative-period) | `relative_period(measure, time_dimension, interval)` | Returns the same measure calculated with shifting time|
| [running_total](/as-code/reference/running-total) | `running_total(measure, running_dimension)`| Returns a running total measure|
| [rank](/as-code/reference/rank) | `rank(order, partition)`| Returns a rank measure|
| [period_to_date](/as-code/reference/period-to-date) | `period_to_date(measure, date_part, date_dimension)`| Returns a cumulative period to date measure |
| [trailing_period](/as-code/reference/trailing_period) | `trailing_period(measure, date_dimension, periods)`| Returns a trailing period measure |


### [Aggregation Functions](/as-code/reference/aggregator-functions)
Aggregation functions group values of multiple rows into a single summary value. They are equivalent to aggregation functions that SQL supports (SUM, COUNT, AVG, MAX, MIN,...).

| Function | Syntax | Purpose |
| --- | --- | --- |
| [count](/as-code/reference/aggregator-functions#count) | `count(field)` | Counts the total number of items in a group, not including NULL values |
| [count_if](/as-code/reference/aggregator-functions#count) | `count_if(condition)` | Count total rows from one table that are satisfied the condition |
| [count_distinct](/as-code/reference/aggregator-functions#countdistinct) | `count_distinct(field)` | Counts the total number of distinct items in a group, not including NULL values. |
| [average](/as-code/reference/aggregator-functions#average) | `average(field)` | Averages the values of items in a group, not including NULL values. |
| [min](/as-code/reference/aggregator-functions#min) | `min(field)` | Computes the item in the group with the smallest numeric value. |
| [max](//as-code/reference/aggregator-functions#max) | `max(field)` | Computes the item in the group with the largest numeric value. |
| [sum](//as-code/reference/aggregator-functions#sum) | `sum(field)` | Sums the total number of items in a group, not including NULL values. |
| [median](//as-code/reference/aggregator-functions#median) | `median(field)` | Computes the median of an expression, which is the value that the values in the expression are below 50% of the time. |
| [stdev](//as-code/reference/aggregator-functions#stdev) | `stdev(field)` | Returns the standard deviation (sample) of the column created by expression unless expression defines a column of lists, in which case returns the standard deviation (sample) of each list. |
| [stdevp](//as-code/reference/aggregator-functions#stdevp) | `stdevp(field)` | Returns the standard deviation (population) of the column created by expression unless expression defines a column of lists, in which case returns the standard deviation (population) of each list. |
| [var](//as-code/reference/aggregator-functions#var) | `var(field)` | Returns the variance (sample) of the column created by expression unless expression defines a column of lists, in which case returns the variance (sample) of each list. |
| [varp](//as-code/reference/aggregator-functions#varp) | `varp(field)` | Returns the variance (population) of the column created by expression unless expression defines a column of lists, in which case returns the variance (population) of each list. |

### [Logical Functions](/as-code/reference/logical-functions)
Logical Functions return value based on some logical conditions such as and, or, not, in, etc.

:::info
Except for `case when` function, the rest of the logical functions are only available in [**Business Calculation**](/docs/business-calculation.md) due to legacy usage. Logical slice-and-dice can also be achieved by using [**AQL Operator**](/as-code/reference/operator.md)
:::
| Function | Syntax | Purpose |
| --- | --- | --- |
| [case when](/as-code/reference/logical-functions#case-when) | `case(when: condition, then: value, else: value)` | goes through conditions and returns a value when the first condition is met (like an IF-THEN-ELSE statement). |
| [and](/as-code/reference/logical-functions#and) | `and(condition1, condition2, [,...])` | compares between two Booleans as expression and returns true when both expressions are true. |
| [or](/as-code/reference/logical-functions#or) | `or(condition1, condition2, [,...])` | compares two Booleans as expression and returns true when one of the expressions is true. |
| [not](/as-code/reference/logical-functions#not) | `not(field)` | takes a single Boolean as an argument and invert it. |
| [is](/as-code/reference/logical-functions#is) | `is(field)` | evaluates the given statement and returns either True or False. |
| [in](/as-code/reference/logical-functions#in) | `in(field, value1, value2, [,...])` | takes a field expression and a list of values. Return true if that list of values contains the value of that field expression. |

### [Time Intelligence Functions](/as-code/reference/time-intelligence-functions)
Time intelligence functions process date/time value such as truncating a timestamp or extracting a subfield from a date or time value.

| Function                                                                | Syntax                                | Purpose                                                                                                   |
|-------------------------------------------------------------------------|---------------------------------------|-----------------------------------------------------------------------------------------------------------|
| [epoch](/as-code/reference/time-intelligence-functions#epoch)           | `epoch(date); epoch(datetime)`        | Returns a Unix timestamp which is the number of seconds that have elapsed since ‘1970-01-01 00:00:00’ UTC |
| [date_trunc](/as-code/reference/time-intelligence-functions#date_trunc) | `date_trunc(datetime, datetime_part)` | Truncate a datetime to the granularity of `datetime_part`                                                 |
| [day](/as-code/reference/time-intelligence-functions#day)               | `day()`                               | Truncate a datetime to the day granularity                                                                |
| [month](/as-code/reference/time-intelligence-functions#month)           | `month()`                             | Truncate a datetime to the month granularity                                                              |
| [year](/as-code/reference/time-intelligence-functions#year)             | `year()`                              | Truncate a datetime to the year granularity                                                               |
| [quarter](/as-code/reference/time-intelligence-functions#quarter)       | `quarter()`                           | Truncate a datetime to the quarter granularity                                                            |
| [week](/as-code/reference/time-intelligence-functions#week)             | `week()`                              | Truncate a datetime to the week granularity                                                               |
| [hour](/as-code/reference/time-intelligence-functions#hour)             | `hour()`                              | Truncate a datetime to the hour granularity                                                               |
| [minute](/as-code/reference/time-intelligence-functions#nminute)        | `minute()`                            | Truncate a datetime to the minute granularity                                                             |

### [Null/Zero Handling Functions](/as-code/reference/null-and-zero-functions)
Null/Zero handling functions make working with null and zero values easier.

| Function                                                              | Syntax                             | Purpose                                                                                                                       |
|-----------------------------------------------------------------------|------------------------------------|-------------------------------------------------------------------------------------------------------------------------------|
| [coalesce](/as-code/reference/null-and-zero-functions#coalesce)       | `coalesce(value1, value2, [,...])` | returns the first non-null value in a list                                                                                    |
| [nullif](/as-code/reference/null-and-zero-functions#nullif)           | `nullif(expr1, expr2)`             | returns NULL if two expressions are equal, otherwise, it returns the first expression.                                        |
| [safe_divide](/as-code/reference/null-and-zero-functions#safe_divide) | `safe_divide(value1, value2)`      | Equivalent to the division granulity operator (X / Y), but returns NULL if an error occurs, such as a division by zero error. |

### [Miscellaneous Functions](/as-code/reference/miscellaneous-functions)
Other functions that don't fit into the above categories.

| Function | Syntax | Purpose |
| --- | --- | --- |
| [cast](/as-code/reference/miscellaneous-functions#cast) | `cast(value, type)` | Converts a value to a specified data type. |
| [concat](/as-code/reference/miscellaneous-functions#concat) | `concat(value1, value2, [,...])` | Concatenates two or more strings. |
| [is_at_level](/as-code/reference/miscellaneous-functions#is_at_level) | `is_at_level(dimension)` | Returns true if the LoD context contains the specified dimension. |
