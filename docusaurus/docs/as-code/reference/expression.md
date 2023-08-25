---
title: 'Expression'
---


### Common Functions
| Functions | Syntax | Purpose |
| --- | --- | --- |
| [select](/docs/as-code/reference/select.md)  | `select(table_expression, field_expression [,..])` | Selects the fields to be returned in the query result. |
| [group](/docs/as-code/reference/group.md)  | `group(table_expression, field_expression [,..])` | Groups the result set by the specified field(s). |
| [filter](/docs/as-code/reference/filter.md)  | `filter(table_expression, condition_clause [,...])` | Filters the result set to include only rows that satisfy the specified conditions |
| [unique](/docs/as-code/refernece/unique.md) | `unique(field_reference [,..])` | Returns the unique values of the specified field(s). |

### Macros
| Functions | Syntax | Purpose |
| --- | --- | --- |
| where | `where(table_expression, condition_clause [,...])` | Embed `filter` into the original expression to filter out rows|
| eval | `eval(expression, context_modifier [,...])` | Apply the context modifier(s) and then evaluate expression within the newly created context |
| keep_grains | `keep_grains(expression, granularity)` | Evaluate an expression while keeping the defined grain(s) within the newly created context. |
| exclude_grains, of_all  | `exclude_grains(expression, granularity)`<br />`of_all(expression, granularity)`  | Evaluate an expression while excluding the defined grain(s) within the newly created context. |
| exact_grains | `exact_grains(expression, granularity)` | Evaluate an expression while using the exact defined grain(s) within the newly created context. |


### [Aggregator Functions](docs/expression/aggregator-functions.md)
| Functions | Syntax | Purpose |
| --- | --- | --- |
| [count](docs/expression/aggregator-functions.md#count) | `count(field)` | Counts the total number of items in a group, not including NULL values |
| [count_distinct](docs/expression/aggregator-functions.md#countdistinct) | `count_distinct(field)` | Counts the total number of distinct items in a group, not including NULL values. |
| [average](docs/expression/aggregator-functions.md#average) | `average(field)` | Averages the values of items in a group, not including NULL values. |
| [min](docs/expression/aggregator-functions.md#min) | `min(field)` | Computes the item in the group with the smallest numeric value. |
| [max](/docs/expression/aggregator-functions.md#max) | `max(field)` | Computes the item in the group with the largest numeric value. |
| [sum](/docs/expression/aggregator-functions.md#sum) | `sum(field)` | Sums the total number of items in a group, not including NULL values. |
| [median](/docs/expression/aggregator-functions.md#median) | `median(field)` | Computes the median of an expression, which is the value that the values in the expression are below 50% of the time. |
| [stdev](/docs/expression/aggregator-functions.md#stdev) | `stdev(field)` | Returns the standard deviation (sample) of the column created by expression unless expression defines a column of lists, in which case returns the standard deviation (sample) of each list. |
| [stdevp](/docs/expression/aggregator-functions.md#stdevp) | `stdevp(field)` | Returns the standard deviation (population) of the column created by expression unless expression defines a column of lists, in which case returns the standard deviation (population) of each list. |
| [var](/docs/expression/aggregator-functions.md#var) | `var(field)` | Returns the variance (sample) of the column created by expression unless expression defines a column of lists, in which case returns the variance (sample) of each list. |
| [varp](/docs/expression/aggregator-functions.md#varp) | `varp(field)` | Returns the variance (population) of the column created by expression unless expression defines a column of lists, in which case returns the variance (population) of each list. |

### [Logical Funtions](/docs/expression/logical-functions.md)
| Funtions | Syntax | Purpose |
| --- | --- | --- |
| [case when](/docs/expression/logical-functions#case-when) | `case(when: condition_expression, then: value_expression, else: value_expression)` | goes through conditions and returns a value when the first condition is met (like an IF-THEN-ELSE statement). |
| [and](/docs/expression/logical-functions#and) | `and(condition_expression, ...)` | compares between two Booleans as expression and returns true when both expressions are true. |
| [or](/docs/expression/logical-functions#or) | `or(condition_expression, ...)` | compares two Booleans as expression and returns true when one of the expressions is true. |
| [not](/docs/expression/logical-functions#not) | `not(field_expression)` | takes a single Boolean as an argument and invert it. |
| [is](/docs/expression/logical-functions#is) | `is(field_expression)` | evaluates the given statement and return either True or False. |
| [in](/docs/expression/logical-functions#in) | `in(field_expression, value_expression, value...)` | takes a field expression and a list of values. Return true if that list of values contains the value of that field expression. |

### [Dealing with Nulls and Zeros Functions](/docs/expression/functions-that-handle-null-or-zero-value.md)
| Funtions | Syntax | Purpose |
| --- | --- | --- |
| [coalesce](/docs/expression/functions-that-handle-null-or-zero-value#coalesce) | `coalesce(val1, val2, ...., val_n)` | returns the first non-null value in a list |
| [nullif](/docs/expression/functions-that-handle-null-or-zero-value#nullif) | `nullif(expr1, expr2)` | returns NULL if two expressions are equal, otherwise it returns the first expression. |
| [safe_divide](/docs/expression/functions-that-handle-null-or-zero-value#safe_divide) | `safe_divide(val1, val2)` | Equivalent to the division operator (X / Y), but returns NULL if an error occurs, such as a division by zero error. |

### [Time Intelligence Functions](/docs/expression/time-intelligence-functions.md)
:::warning 
Currently, Holistics only supports `epoch` funtion. Other functions are not available.
:::

| Functions | Syntax | Purpose |
| --- | --- | --- |
| [epoch](/docs/expression/time-intelligence-functions#epoch) | `epoch(date); epoch(datetime)` | Returns a Unix timestamp which is the number of seconds that have elapsed since ‘1970-01-01 00:00:00’ UTC |
| [date_trunc](/docs/expression/time-intelligence-functions#date_trunc) | `date_trunc(datetime, time_col: 'year', 'quarter', 'month', 'week', 'day', 'hour', 'minute')` | Truncate a TIMESTAMP on secific date part |
| [now](/docs/expression/time-intelligence-functions#now) | `now()` | Returns current timestamp |
| [day](/docs/expression/time-intelligence-functions#day) | `day()` | Extract the day from a given timestamp |
| [month](/docs/expression/time-intelligence-functions#month) | `month()` | Extract the month from a given timestamp |
| [year](/docs/expression/time-intelligence-functions#year) | `year()` | Extract the year from a given timestamp |
| [quarter](/docs/expression/time-intelligence-functions#quarter) | `quarter()` | Extract the quarter from a given timestamp |
| [week](/docs/expression/time-intelligence-functions#week) | `week()` | Extract the week from a given timestamp |
| [hour](/docs/expression/time-intelligence-functions#hour) | `hour()` | Extract the hour from a given timestamp |
| [minute](/docs/expression/time-intelligence-functions#nminute) | `minute()` | Extract the minute from a given timestamp |
| [week_day](/docs/expression/time-intelligence-functions#week_day) | `week_day()` | Return the day number of a specific date (within a week) |
| [week_num](/docs/expression/time-intelligence-functions#week_num) | `week_num()` | Return the week number of a specific date (within a year) |