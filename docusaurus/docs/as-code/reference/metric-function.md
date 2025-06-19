---
title: 'Metric Functions Overview'
---

Metric functions transform an input metric expression into another metric expression, usually through modifying the [context](/as-code/amql/aql-concepts-context) of that input expression. These functions are broken down into these categories:
* [Condition Functions](/as-code/reference/metric-function#condition-functions)
* [Relationship Functions](/as-code/reference/metric-function#relationship-functions)
* [LOD Functions](/as-code/reference/metric-function#lod-functions)
* [Window Functions](/as-code/reference/metric-function#window-functions)

### Condition Functions
Condition Functions restrict the values to be aggregated for a metric based on specified conditions.

| Function                          | Syntax                      | Purpose                                |
|-----------------------------------|-----------------------------|----------------------------------------|
| [where](/as-code/reference/where) | `where(measure, condition)` | Apply condition(s) to original measure |

### Relationship Functions
Relationship Functions change the default relationships defined at dataset level for a specific metric.

| Function                                                    | Syntax                                      | Purpose                                                                      |
|-------------------------------------------------------------|---------------------------------------------|------------------------------------------------------------------------------|
| [with_relationships](/as-code/reference/with-relationships) | `with_relationships(measure, relationship)` | Specifies what existing relationship(s) to used for this measure calculation |

### LOD Functions
LOD Functions modify the [Level of Detail](/as-code/amql/level-of-detail) of a metric to serve specific analytics needs.

| Function                                                      | Syntax                              | Purpose                                                 |
|---------------------------------------------------------------|-------------------------------------|---------------------------------------------------------|
| [exclude, exclude_grains, of_all](/as-code/reference/of_all) | `of_all(expression, model, dim)`    | Exclude dimension(s) from a measure calculation         |
| [keep, keep_grains](/as-code/reference/keep)                 | `keep_grains(measure, model, dim)` | Keep only dimension(s) for this measure calculation      |
| [dimensionalize](/as-code/reference/dimensionalize)               | `dimensionalize(measure, model, dim)` | Choose exact dimension(s) for this measure calculation  |

### Time-based Functions
Time-based Functions are functions that change the time context of a metric to serve analytics needs like cumulative total, period-to-date, comparison with previous periods, etc.

| Function                                              | Syntax                                               | Purpose                                             |
|-------------------------------------------------------|------------------------------------------------------|-----------------------------------------------------|
| [running_total](/as-code/reference/running-total)     | `running_total(measure, running_dimension)`          | Calculates a running total measure                  |
| [period_to_date](/as-code/reference/period-to-date)   | `period_to_date(measure, date_part, date_dimension)` | Calculates a cumulative period to date measure      |
| [exact_period](/as-code/reference/exact-period)       | `exact_period(measure, time_dimension, time_range) ` | Calculates a measure in a custom period             |
| [relative_period](/as-code/reference/relative-period) | `relative_period(measure, time_dimension, interval)` | Calculates a measure with in a relative time period |
| [trailing_period](/as-code/reference/trailing_period) | `trailing_period(measure, date_dimension, periods)`  | Calculates a measure in trailing periods            |

### Window Functions
AQL Window Functions provide ways to do secondary calculations like navigating (previous, next), ranking, or aggregating (sum, avg, etc.) across a subset of rows of a table. These are analogous to SQL window functions. For detailed information about how Window Functions work in general, see [Window Functions Overview](/as-code/reference/window-function).

| Function                                          | Syntax                                        | Purpose                                                        |
|---------------------------------------------------|-----------------------------------------------|----------------------------------------------------------------|
| [rank](/as-code/reference/rank)                    | `rank(order, partition)`                      | Calculates the (skip) rank of a value                          |
| [dense_rank](/as-code/reference/dense_rank)        | `dense_rank(order, partition)`                | Calculates the dense rank of a value                           |
| [ntile](/as-code/reference/ntile)                  | `ntile(ranks, order, partition)`              | Divides rows into ranked groups                                 |
| [percent_rank](/as-code/reference/percent_rank)    | `percent_rank(order, partition)`              | Calculates the relative percentile rank of a value             |
| [first_value](/as-code/reference/first_value)      | `first_value(expr, order, partition)`         | Returns the value from the first row of the window frame       |
| [last_value](/as-code/reference/last_value)        | `last_value(expr, order, partition)`          | Returns the value from the last row of the window frame        |
| [nth_value](/as-code/reference/nth_value)          | `nth_value(expr, index, order, partition)`    | Returns the value from the Nth row of the window frame         |
| [previous](/as-code/reference/previous)           | `previous(value, order_by)`                   | Calculates the value in the previous row                       |
| [next](/as-code/reference/next)                   | `next(value, order_by)`                       | Calculates the value in the next row                           |
| [window_sum](/as-code/reference/window_sum)       | `window_sum(measure, order_by, partition)`    | Calculates the sum of measure values                           |
| [window_avg](/as-code/reference/window_avg)       | `window_avg(measure, order_by, partition)`    | Calculates the average of measure values                       |
| [window_min](/as-code/reference/window_min)       | `window_min(measure, order_by, partition)`    | Calculates the minimum of measure values                       |
| [window_max](/as-code/reference/window_max)       | `window_max(measure, order_by, partition)`    | Calculates the maximum of measure values                       |
| [window_count](/as-code/reference/window_count)   | `window_count(measure, order_by, partition)`  | Calculates the count of measure values                         |
| [window_stdev](/as-code/reference/window_stdev)   | `window_stdev(measure, order_by, partition)`  | Calculates the standard deviation of measure values            |
| [window_stdevp](/as-code/reference/window_stdevp) | `window_stdevp(measure, order_by, partition)` | Calculates the population standard deviation of measure values |
| [window_var](/as-code/reference/window_var)       | `window_var(measure, order_by, partition)`    | Calculates the variance of measure values                      |
| [window_varp](/as-code/reference/window_varp)     | `window_varp(measure, order_by, partition)`   | Calculates the population variance of measure values           |
