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
| [Text Functions](/as-code/reference/text-functions) | Manipulate and transform text strings |
| [AI Functions](/as-code/reference/ai-functions) | Provide natural language processing and machine learning capabilities |
| [Time Intelligence Functions](/as-code/reference/time-intelligence-functions) | Process date/time value such as truncating a timestamp or extracting a subfield from a date or time value|
| [Null/Zero Handling Functions](/as-code/reference/null-and-zero-functions) | Make working with null and zero values easier |
| [SQL Passthrough Functions](/as-code/reference/sql-passthrough-functions) | Call native database functions directly within AQL queries |
| [Miscellaneous Functions](/as-code/reference/miscellaneous-functions) | Other functions that don't fit into the above categories |



### Table Functions
Table functions transform an input table expression into an output table result.

| Function | Syntax | Purpose |
| --- | --- | --- |
| [select](/as-code/reference/select)  | `select(table, field)` | Selects the fields to be returned in the query result. |
| [group](/as-code/reference/group)  | `group(table, field)` | Groups the result set by the specified field(s). |
| [filter](/as-code/reference/filter)  | `filter(table, field)` | Filters and return the results that satisfy the conditions |
| [unique](/as-code/reference/unique) | `unique(table, field)` | Returns the unique values of the specified field(s). |


### Metric Functions
Metric functions transform an input metric expression into another metric expression.

| Function | Syntax | Purpose |
| --- | --- | --- |
| [where](/as-code/reference/where) | `where(measure, condition)` | Apply condition(s) to original measure|
| [exclude, exclude_grains, of_all](/as-code/reference/of_all)  | `exclude_grains(measure, model, dim)`<br /> <br />`of_all(expression, model, dim)`  | Exclude dimension(s) from a measure calculation|
| [dimensionalize](/as-code/reference/dimensionalize) | `dimensionalize(measure, model, dim)` | Choose exact dimension(s) for this measure calculation |
| [percent_of_total](/as-code/reference/percent_of_total) | `percent_of_total(metric, total_type)` | Calculate percentage of a metric relative to row, column, or grand total |
| [with_relationships](/as-code/reference/with_relationships) | `with_relationships(measure, relationship)` | Specifies what existing relationship(s) to used for this measure calculation |
| [exact_period](/as-code/reference/exact_period) | `exact_period(measure, time_dimension, time_range) ` | Returns the same measure calculated in a custom period.|
| [relative_period](/as-code/reference/relative_period) | `relative_period(measure, time_dimension, interval)` | Returns the same measure calculated with shifting time|
| [running_total](/as-code/reference/running_total) | `running_total(measure, running_dimension)`| Returns a running total measure|
| [rank](/as-code/reference/rank) | `rank(order, partition)`| Returns a rank measure|
| [period_to_date](/as-code/reference/period_to_date) | `period_to_date(measure, date_part, date_dimension)`| Returns a cumulative period to date measure |
| [trailing_period](/as-code/reference/trailing_period) | `trailing_period(measure, date_dimension, periods)`| Returns a trailing period measure |


### [Aggregation Functions](/as-code/reference/aggregator-functions)
Aggregation functions group values of multiple rows into a single summary value. They are equivalent to aggregation functions that SQL supports (SUM, COUNT, AVG, MAX, MIN,...).

| Function | Syntax | Purpose |
| --- | --- | --- |
| [count](/as-code/reference/aggregator-functions#count) | `count(field)` | Counts the total number of items in a group, not including NULL values |
| [count_if](/as-code/reference/aggregator-functions#count) | `count_if(condition)` | Count total rows from one table that are satisfied the condition |
| [count_distinct](/as-code/reference/aggregator-functions#count_distinct) | `count_distinct(field)` | Counts the total number of distinct items in a group, not including NULL values. |
| [average](/as-code/reference/aggregator-functions#average-alias-avg) | `average(field)` | Averages the values of items in a group, not including NULL values. |
| [min](/as-code/reference/aggregator-functions#min) | `min(field)` | Computes the item in the group with the smallest numeric value. |
| [max](/as-code/reference/aggregator-functions#max) | `max(field)` | Computes the item in the group with the largest numeric value. |
| [sum](/as-code/reference/aggregator-functions#sum) | `sum(field)` | Sums the total number of items in a group, not including NULL values. |
| [median](/as-code/reference/aggregator-functions#median) | `median(field)` | Computes the median of an expression, which is the value that the values in the expression are below 50% of the time. |
| [stdev](/as-code/reference/aggregator-functions#stdev) | `stdev(field)` | Returns the standard deviation (sample) of the column created by expression unless expression defines a column of lists, in which case returns the standard deviation (sample) of each list. |
| [stdevp](/as-code/reference/aggregator-functions#stdevp) | `stdevp(field)` | Returns the standard deviation (population) of the column created by expression unless expression defines a column of lists, in which case returns the standard deviation (population) of each list. |
| [var](/as-code/reference/aggregator-functions#var) | `var(field)` | Returns the variance (sample) of the column created by expression unless expression defines a column of lists, in which case returns the variance (sample) of each list. |
| [varp](/as-code/reference/aggregator-functions#varp) | `varp(field)` | Returns the variance (population) of the column created by expression unless expression defines a column of lists, in which case returns the variance (population) of each list. |
| [corr](/as-code/reference/aggregator-functions#corr) | `corr(table, field1, field2)` | Returns the Pearson correlation coefficient of two number fields. |
| [string_agg](/as-code/reference/aggregator-functions#string_agg) | `string_agg(expression, sep: separator)` | Returns a text that is the concatenation of all values of the expression. |
| [percentile_cont](/as-code/reference/aggregator-functions#percentile_cont) | `percentile_cont(expression, percentile)` | Returns the value at the given percentile with interpolation between adjacent values. |
| [percentile_disc](/as-code/reference/aggregator-functions#percentile_disc) | `percentile_disc(expression, percentile)` | Returns the value at the given percentile using discrete values. |
| [min_by](/as-code/reference/aggregator-functions#min_by) | `min_by(table, value, by)` | Returns the value from the row where another field is minimum. |
| [max_by](/as-code/reference/aggregator-functions#max_by) | `max_by(table, value, by)` | Returns the value from the row where another field is maximum. |

### [Logical Functions](/as-code/reference/logical-functions)
Logical Functions return value based on some logical conditions such as and, or, not, in, etc.

:::info
Except for `case when` function, the rest of the logical functions are only available in [**Business Calculation**](/docs/business-calculation) due to legacy usage. Logical slice-and-dice can also be achieved by using [**AQL Operator**](/as-code/reference/operator)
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
| [date_format](/as-code/reference/time-intelligence-functions#date_format) | `date_format(datetime, format)`       | Formats a date according to the specified format string                                                   |
| [from_unixtime](/as-code/reference/time-intelligence-functions#from_unixtime) | `from_unixtime(number)`               | Converts a Unix timestamp to a datetime value                                                             |
| [last_day](/as-code/reference/time-intelligence-functions#last_day)     | `last_day(datetime, date_part)`       | Returns the last day of the period for a given date                                                       |
| [day](/as-code/reference/time-intelligence-functions#date_trunc)               | `day()`                               | Truncate a datetime to the day granularity                                                                |
| [month](/as-code/reference/time-intelligence-functions#date_trunc)           | `month()`                             | Truncate a datetime to the month granularity                                                              |
| [year](/as-code/reference/time-intelligence-functions#date_trunc)             | `year()`                              | Truncate a datetime to the year granularity                                                               |
| [quarter](/as-code/reference/time-intelligence-functions#date_trunc)       | `quarter()`                           | Truncate a datetime to the quarter granularity                                                            |
| [week](/as-code/reference/time-intelligence-functions#date_trunc)             | `week()`                              | Truncate a datetime to the week granularity                                                               |
| [hour](/as-code/reference/time-intelligence-functions#date_trunc)             | `hour()`                              | Truncate a datetime to the hour granularity                                                               |
| [minute](/as-code/reference/time-intelligence-functions#date_trunc)        | `minute()`                            | Truncate a datetime to the minute granularity                                                             |

### [Null/Zero Handling Functions](/as-code/reference/null-and-zero-functions)
Null/Zero handling functions make working with null and zero values easier.

| Function                                                              | Syntax                             | Purpose                                                                                                                       |
|-----------------------------------------------------------------------|------------------------------------|-------------------------------------------------------------------------------------------------------------------------------|
| [coalesce](/as-code/reference/null-and-zero-functions#coalesce)       | `coalesce(value1, value2, [,...])` | returns the first non-null value in a list                                                                                    |
| [nullif](/as-code/reference/null-and-zero-functions#nullif)           | `nullif(expr1, expr2)`             | returns NULL if two expressions are equal, otherwise, it returns the first expression.                                        |
| [safe_divide](/as-code/reference/null-and-zero-functions#safe_divide) | `safe_divide(value1, value2)`      | Equivalent to the division granulity operator (X / Y), but returns NULL if an error occurs, such as a division by zero error. |

### [Text Functions](/as-code/reference/text-functions)
Manipulate and transform text strings.

| Function | Syntax | Purpose |
| --- | --- | --- |
| [concat](/as-code/reference/text-functions#concat) | `concat(value1, value2, [,...])` | Concatenates two or more strings. |
| [find](/as-code/reference/text-functions#find) | `find(text, substring)` | Returns the 1-based index of the first occurrence of a substring. |
| [left](/as-code/reference/text-functions#left) | `left(text, length)` | Returns the leftmost characters of a text string. |
| [right](/as-code/reference/text-functions#right) | `right(text, length)` | Returns the rightmost characters of a text string. |
| [mid](/as-code/reference/text-functions#mid) | `mid(text, start, length)` | Extracts a substring from a specified position. |
| [len](/as-code/reference/text-functions#len) | `len(text)` | Returns the length of a text string. |
| [lpad](/as-code/reference/text-functions#lpad) | `lpad(text, length, pad_string)` | Pads the left side of a string with a specified character. |
| [rpad](/as-code/reference/text-functions#rpad) | `rpad(text, length, pad_string)` | Pads the right side of a string with a specified character. |
| [lower](/as-code/reference/text-functions#lower) | `lower(text)` | Converts text to lowercase. |
| [upper](/as-code/reference/text-functions#upper) | `upper(text)` | Converts text to uppercase. |
| [trim](/as-code/reference/text-functions#trim) | `trim(text)` | Removes leading and trailing whitespace. |
| [ltrim](/as-code/reference/text-functions#ltrim) | `ltrim(text)` | Removes leading whitespace. |
| [rtrim](/as-code/reference/text-functions#rtrim) | `rtrim(text)` | Removes trailing whitespace. |
| [regexp_extract](/as-code/reference/text-functions#regexp_extract) | `regexp_extract(text, regex, [occurrence], [group], [flags])` | Extracts substrings using regular expressions. |
| [regexp_like](/as-code/reference/text-functions#regexp_like) | `regexp_like(text, regex, [flags])` | Checks if text matches a regular expression. |
| [regexp_replace](/as-code/reference/text-functions#regexp_replace) | `regexp_replace(text, regex, substitute, [flags])` | Replaces text using regular expressions. |
| [replace](/as-code/reference/text-functions#replace) | `replace(text, old_substring, new_substring)` | Replaces all occurrences of a substring. |
| [split_part](/as-code/reference/text-functions#split_part) | `split_part(text, delimiter, part_number)` | Splits text and returns a specific part. |

### [AI Functions](/as-code/reference/ai-functions)
Provide natural language processing and machine learning capabilities within AQL queries.

:::warning Platform Availability
AI functions are **only available on Databricks and Snowflake** data platforms.
:::

| Function | Syntax | Purpose |
| --- | --- | --- |
| [ai_complete](/as-code/reference/ai-functions#ai_complete) | `ai_complete(model, prompt)` | Queries an AI model with a text prompt and returns the generated response. |
| [ai_similarity](/as-code/reference/ai-functions#ai_similarity) | `ai_similarity(text1, text2)` | Calculates the semantic similarity between two text strings. |
| [ai_classify](/as-code/reference/ai-functions#ai_classify) | `ai_classify(text, ...categories)` | Classifies text into one of the provided categories using AI. |
| [ai_summarize](/as-code/reference/ai-functions#ai_summarize) | `ai_summarize(content)` | Generates a concise summary of the provided text content using AI. |

### [SQL Passthrough Functions](/as-code/reference/sql-passthrough-functions)
Call native database functions directly within AQL queries.

| Function | Syntax | Purpose |
| --- | --- | --- |
| [sql_text](/as-code/reference/sql-passthrough-functions#sql_text) | `sql_text('FUNCTION_NAME', param1, param2, ...)` | Calls a native SQL function that returns a text value. |
| [sql_number](/as-code/reference/sql-passthrough-functions#sql_number) | `sql_number('FUNCTION_NAME', param1, param2, ...)` | Calls a native SQL function that returns a numeric value. |
| [sql_datetime](/as-code/reference/sql-passthrough-functions#sql_datetime) | `sql_datetime('FUNCTION_NAME', param1, param2, ...)` | Calls a native SQL function that returns a datetime value. |
| [sql_date](/as-code/reference/sql-passthrough-functions#sql_date) | `sql_date('FUNCTION_NAME', param1, param2, ...)` | Calls a native SQL function that returns a date value. |
| [sql_truefalse](/as-code/reference/sql-passthrough-functions#sql_truefalse) | `sql_truefalse('FUNCTION_NAME', param1, param2, ...)` | Calls a native SQL function that returns a boolean value. |
| [agg_text](/as-code/reference/sql-passthrough-functions#agg_text) | `agg_text('FUNCTION_NAME', param1, param2, ...)` | Calls a native SQL aggregate function that returns a text value. |
| [agg_number](/as-code/reference/sql-passthrough-functions#agg_number) | `agg_number('FUNCTION_NAME', param1, param2, ...)` | Calls a native SQL aggregate function that returns a numeric value. |
| [agg_datetime](/as-code/reference/sql-passthrough-functions#agg_datetime) | `agg_datetime('FUNCTION_NAME', param1, param2, ...)` | Calls a native SQL aggregate function that returns a datetime value. |
| [agg_date](/as-code/reference/sql-passthrough-functions#agg_date) | `agg_date('FUNCTION_NAME', param1, param2, ...)` | Calls a native SQL aggregate function that returns a date value. |
| [agg_truefalse](/as-code/reference/sql-passthrough-functions#agg_truefalse) | `agg_truefalse('FUNCTION_NAME', param1, param2, ...)` | Calls a native SQL aggregate function that returns a boolean value. |

### [Miscellaneous Functions](/as-code/reference/miscellaneous-functions)
Other functions that don't fit into the above categories.

| Function | Syntax | Purpose |
| --- | --- | --- |
| [cast](/as-code/reference/miscellaneous-functions#cast) | `cast(value, type)` | Converts a value to a specified data type. |
| [is_at_level](/as-code/reference/miscellaneous-functions#is_at_level) | `is_at_level(dimension)` | Returns true if the LoD context contains the specified dimension. |
