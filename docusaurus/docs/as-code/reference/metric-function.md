---
title: 'Metric Functions'
---

Metric functions transform an input metric expression into another metric expression, usually through modifying the [context](/as-code/amql/aql-concepts-context) of that input expression. These functions are broken down into these categories:
* [Condition Functions](/as-code/reference/metric-function#condition-functions)
* [Relationship Functions](/as-code/reference/metric-function#relationship-functions)
* [LOD Functions](/as-code/reference/metric-function#lod-functions)
* [Window Functions](/as-code/reference/metric-function#window-functions)

### Condition Functions
Condition Functions restrict the values to be aggregated for a metric based on specified conditions.

| Function | Syntax | Purpose |
| --- | --- | --- |
| [where](/as-code/reference/macros/where.md) | `where(table, condition1, condition2, [,...])` | Embed `filter` into the original expression to filter out rows|

### Relationship Functions
Relationship Functions change the default relationships defined at dataset level for a specific metric.

| Function | Syntax | Purpose |
| --- | --- | --- |
| [with_relationships](/as-code/reference/with-relationships) | `with_relationships(relationship1, relationship2, [,...])` | Specifies  existing relationships that are used to calculate a specific measure  |

### LOD Functions
LOD Functions modify the [Level of Detail](/as-code/amql/level-of-detail) of a metric to serve specific analytics needs.

| Function | Syntax | Purpose |
| --- | --- | --- |
| [exclude, exclude_grains, of_all](/as-code/reference/macros/exclude.md)  | `exclude_grains(expression, granularity)`<br /> <br />`of_all(expression, granularity)`  | Evaluate an expression while excluding the defined grain(s) within the newly created context. |
| [exact_grains](/as-code/reference/macros/exact-grains.md) | `exact_grains(expression, granularity)` | Evaluate an expression while using the exact defined grain(s) within the newly created context. |
| [eval](/as-code/reference/macros/eval.md) | `eval(expression, context1, context2, [,...])` | Apply the context modifier(s) and then evaluate expression within the newly created context |

### Window Functions
Window Functions provide ways to modify an existing metric to support analytics use cases that require accumulation or comparisons across a subset of data of a given query. These are analogous to SQL window functions.

| Function | Syntax | Purpose |
| --- | --- | --- |
| [exact_period](/as-code/reference/exact-period.md) | `exact_period(measure, time_dimension, time_range) ` | Returns the same measure calculated in a custom period.|
| [relative_period](/as-code/reference/relative-period.md) | `relative_period(measure, time_dimension, interval)` | Returns the same measure calculated with shifting time|
| [running_total](as-code/reference/running-total) | `running_total(expression, running_dimension_1, running_dimension_2, [,...])`| Returns a running total measure|
