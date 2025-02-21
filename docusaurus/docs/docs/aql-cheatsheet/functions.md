---
title: 'AQL Cheatsheet'
description: "This guide contains AQL cheatsheet for quick reference"
---


## select

### Syntax
 
  ```tsx type="Original"
  select(table, field1, [field2, ...])
  ```


  ```tsx type="Pipe"
  table | select(field1, [field2, ...])
  ```

### Description


Returns a table with only the specified fields. `select` is typically used to limit the output of a dataset or to define calculated fields for further transformations. It is often the first step after loading a dataset and should be followed by metric or aggregation functions.

### Tags


AQL Function, Table Function

### Examples
 
  ```tsx title="Select user ID and email from the users dataset"
users | select(users.id, users.email)
  ```
 
  ```tsx title="Average total order value for each user ID"
orders 
| group(orders.user_id) 
| select(orders.user_id, total_value: sum(orders.value)) 
| average(total_value)
  ```
  
 
  ```tsx title="Select user ID and email for male users"
users | filter(users.gender == 'm') | select(users.id, users.email)
  ```

### Inputs


 - table (table:required): The input table expression to query from.
 - field1 (field:required): The first field to select from the table.
 - [field2, ...] (field:optional, repeatable): Additional fields to select from the table.

### Output


Returns a table with only the specified fields.

### Learn more

[Learn more](/as-code/reference/select)



## group

### Syntax

  ```tsx type="Original"
  group(table, field1, [field2, ...])
  ```


  ```tsx type="Pipe"
  table | group(field1, [field2, ...])
  ```


### Description
Returns a table grouped by one or more specified fields. `group` is typically used to aggregate data by categories or dimensions, preparing the dataset for subsequent metric calculations. It must be followed by `select` or other aggregation functions.

### Tags


AQL Function, Table Function

### Examples

  ```tsx title="Group users by country and count the number of users per country"
users | group(users.country) | select(users.country, user_count: count(users.id))
  ```
 
  ```tsx title="Group users by country and gender"
users | group(users.country, users.gender) | select(users.country, users.gender, user_count: count(users.id))
  ```


  ```tsx title="GGroup active users by sign-up month"
  users | filter(users.status == 'active') | group(month(users.sign_up_at)) | select(sign_up_month: month(users.sign_up_at), active_user_count: count(users.id))
  ```
  

### Inputs

 - table (required): The input table expression to group.
 - field1 (required): The first field to group by.
 - [field2, ...] (optional, repeatable): Additional fields to group by.

### Output
- table: a table grouped by the specified fields.

### Learn more

[Learn more](/as-code/reference/group)



## filter

### Syntax

  ```tsx type="Original"
  filter(table, condition1, [condition2, ...])
  ```


  ```tsx type="Pipe"
  table | filter(condition1, [condition2, ...])
  ```


### Description

Returns a table containing only the rows that satisfy one or more specified conditions. `filter` is commonly used to narrow down datasets based on specific criteria before applying further transformations or aggregations.

**Key Difference**: While `where` filters metrics by conditions applied to measures, `filter` works at the row level of a table, allowing conditions on any expression valid within the table context.

### Tags


AQL Function, Table Function

### Examples

 
  ```tsx title="Filter users from Canada"
users | filter(users.country == 'Canada')
  ```

 
  ```tsx title="Filter users from Canada and age above 30"
users | filter(users.country == 'Canada', users.age > 30)
  ```

  ```tsx title="Filter users with premium orders"
  users | filter(sum(orders.value) > 1000)
  ```
  

### Inputs


 - table (required): The input table expression to filter.
 - condition1 (required): The first condition to apply in the filter.
 - [condition2, ...] (optional, repeatable): Additional filter conditions.

### Output


- table: a table containing rows that meet the specified conditions.

### Learn more

[Learn more](/as-code/reference/filter)



## unique

### Syntax

  ```tsx type="Original"
  unique(dimension, [dimension2, ...])
  ```


  ```tsx type="Pipe"
unique(dimension1, [dimension2, ...])
  ```


### Description

Returns a table with unique combinations of the specified dimensions. `unique` is commonly used to identify distinct values in one or more fields, providing a foundation for further analysis or filtering.

### Tags


AQL Function, Table Function

### Examples

 
  ```tsx title="Get unique countries from the users dataset"
  unique(customer_data.country) 
  ```

 
  ```tsx title="Returns the total number of products by product name"
  unique(products.name) | select(products.name, count(products.id))

  ```

  

### Inputs

 - dimension (dimension: required): The field to get unique values from.
 - [dimension2, ...] (dimension, optional, repeatable): Additional fields to get unique values from.

### Output


- table: a table with unique values of the specified fields.

### Learn more

[Learn more](/as-code/reference/unique)

## top

### Syntax

  ```tsx type="Original"
top(n, dimension, by: measure, [logic]) => table
```


### Description

Returns the top N values of a specified dimension based on one or more measures. The rows are sorted in descending order by the specified measure. By default, the `top` function uses the 'skip' ranking logic, similar to the rank function. You can switch to 'dense' logic using the `logic: 'dense'` parameter


### Tags


AQL Function, Table Function

### Examples

 
  ```tsx title="Get top 5 users based on order count"
top(5, users.name, by: count(orders.id))
  ```

 
  ```tsx title="Top 10 products based on total sales value"
top(10, products.name, by: sum(order_items.order_value))
  ```

```tsx title="Top 5 users using dense ranking"
top(5, users.name, by: count(orders.id), logic: 'dense')
```

```tsx title="Average age of top 5 users by order count"
top(5, users.name, by: count(orders.id)) | select(average(users.age))
```
  

### Inputs
- n (number:required): The number of top values to return.
- dimension (dimension:required): field - The dimension used to determine the top values.
- by (metric:required): The measure to rank by.
- logic (string:optional): The ranking logic ('skip' or 'dense'). Default is 'skip'.

### Output
- table (table): return a new table with one row for each top value of the specified dimension.


### Learn more

[Learn more](/as-code/reference/unique)



## where

### Syntax

  ```tsx type="Original"
  where(measure, condition)
  ```

  ```tsx type="Pipe"
  table | where(measure, condition)
  ```


### Description

Returns a metric filtered by the specified condition. The `where` function is commonly used to narrow down metric calculations based on specific criteria, making it easier to define conditional metrics.

**Key Difference**: While `filter` operates on tables and filters rows based on conditions, `where` operates on metrics, applying conditions within the context of an existing measure.

### Tags

AQL Function, Metric Function, Condition

### Examples

 
  ```tsx title="Calculate total order value for completed orders"
sum(orders.value) | where(orders.status == 'completed')
  ```
  
 
  ```tsx title="Sum of sales for electronics products"
order_items | sum(order_items.quantity * products.price) | where(products.category == 'Electronics')
  ```
  
 
  ```tsx title="Revenue generated in the last 30 days"
sum(orders.value) | where(orders.created_at >= (@today - interval(30 days)))
  ```
  

### Inputs

 - metric (metric: required): The original measure to which the condition will be applied.
 - condition (condition: required): The condition to restrict the measure values.

### Output


A metric expression with conditions applied to the measure.

### Learn more

[Learn more](https://www.holistics.io/docs/as-code/reference/where)



## with_relationships

### Syntax

  ```tsx type="Original"

with_relationships(measure, relationship)
  ```

  ```tsx type="Pipe"
metric | with_relationships(relationship1, [relationship2, ...])
  ```


### Description

Returns a metric evaluated using [specific relationships that are not active by default](/docs/relationships-in-dataset#using-with_relationships). The `with_relationships` function is commonly used to calculate metrics involving inactive relationships, such as [role-playing dimensions](/docs/dataset-path-ambiguity#example-1-role-playing-dimension) or fact constellation schemas.

### Tags


AQL Function, Metric Function, Relationship

### Examples

 
  ```tsx title="Count of orders delivered"
count(orders.id) | with_relationships(orders.delivered_at > dim_dates.date)
  ```

 
  ```tsx title="Total order value considering both order and delivery dates"
sum(orders.value) | with_relationships(orders.created_at > dim_dates.date, orders.delivered_at > dim_dates.date)
  ```
  

### Inputs
 - metric (metric: required): The original measure to which the specified relationship(s) will apply.
 - relationship (relationship: required): The pre-defined relationship(s) to apply to the measure calculation.

### Output

- A metric expression with specified relationships applied for measure calculations.

### Learn more

[Learn more](https://www.holistics.io/docs/as-code/reference/with-relationships)


## exclude

### Syntax

  ```tsx type="Original"
exclude(metric, model, [dimension, ...], keep_filters: false) => metric
  ```

  ```tsx type="Pipe"
metric | exclude(model, [dimension, ...], keep_filters: false) => metric
  ```

### Description

Returns a metric evaluated without certain dimensions or grains. The `exclude` function, an alias of `of_all()`, is commonly used to calculate metrics without being affected by specific groupings or filters.

### Tags


AQL Function, Metric Function, Level of Detail

### Examples


  ```tsx title="Total sales ignoring country grouping"
  sum(order_items.order_value) | exclude(order_items.country)
  ```
 
  ```tsx title="Counts orders excluding category dimension"
  orders | count(orders.id) | of_all(orders.category) // of_all is an alias for exclude
  ```

  ```tsx title="Percent of total across all countries (i.e ignoring country dimension)"
  sum(order_items.order_value) / (sum(order_items.order_value) | exclude(order_items.country)) 
  ```


### Inputs
- metric (metric:required): The measure to exclude dimension from.
- model (model:optional, repeatable): model - Model whose dimensions should be excluded.
- dimension (dimension:optional, repeatable): dimension - Specific dimensions to exclude.
- keep_filters (boolean: optional): Whether to keep filters applied on excluded dimensions. Default is false.

### Output
- metric (metric): a metric expression after excluding specified dimension(s).

### Learn more

[Learn more](https://www.holistics.io/docs/as-code/reference/exclude)



## keep

### Syntax

  ```tsx type="Original"
keep(metric, model, [dimension, ...]) => metric
  ```

  ```tsx type="Pipe"
metric | keep(model, [dimension, ...]) => metric
  ```

### Description


Returns a metric evaluated only against the specified dimensions or grains, ignoring all other dimensions. The `keep` function ensures that calculations remain at a consistent level of detail, unaffected by additional fields in the query.

**Key Difference**: `keep` is for keeping metric calculation at certain dimensions or grains, while `exlclude` is about ignoring specific dimensions or grains.

### Tags

AQL Function, Metric Function, Level of Detail

### Examples

 
  ```tsx title="Total spent by user email"
sum(order_items.order_value) | keep(users.email)
  ```
  

 
  ```tsx title="Total spent grouped by users model"
// This keeps the grain of the entire user model during the metric calculation
sum(order_items.order_value) | keep_grains(users)
  ```
  
 
  ```tsx title="AOV calculation per user"
(sum(order_items.order_value) / count(order_items.order_id)) | keep_grains(users)
  ```
  

### Inputs
- metric (metric:required): metric - The input metric to modify.
- model (model:optional, repeatable): model - Model whose dimensions should be kept.
- dimension (dimension:optional, repeatable): dimension - Specific dimensions to keep.

### Output
- metric (metric): A metric expression focused on retaining specified dimensions.

### Learn more

[Learn more](https://www.holistics.io/docs/as-code/reference/keep)


## dimensionalize

### Syntax

  ```tsx type="Original"
dimensionalize(measure, [dimension...]) => dimension
  ```

  ```tsx type="Pipe"
measure | dimensionalize([dimension, ...]) => dimension
  ```


### Description

Returns a dimension evaluated using a specific Level of Detail (LoD) context, regardless of outer query context. The `dimensionalize` function ensures that calculations remain at a fixed grain, commonly used for cohort analysis, customer lifetime value, or dimensionalized measures.

**Key Difference**: Unlike `keep` which retains specified grains in metric calculation, `dimensionalize` evaluates the calculation at specified grains, **and turn it into a dimension**. Therefore it only works when putting inside a dimension definition.

### Tags


AQL Function, Metric Function, Level of Detail

### Examples

 
  ```tsx title="Total amount spent by each user"
  sum(orders.amount) | dimensionalize(users.id)
  ```
  
 
```tsx title="Average Customer Lifetime Value across all users"
// Define customer_lifetime_value dimension
sum(orders.amount) | dimensionalize(users.id)
// average_customer_value metric
average(users.customer_lifetime_value)
```
 
### Inputs
 - measure (measure: required): The metric to evaluate at a fixed grain.
 - dimension (dimension: required, repeatable): The dimension(s) to use as the Level of Detail.

### Output


A metric expression uniquely defined by specified dimensions.

### Learn more

[Learn more](https://www.holistics.io/docs/as-code/reference/dimensionalize)



## running_total

### Syntax


running_total(measure, running_dimension)

### Description


Calculates a running total measure.

### Tags


AQL Function, Metric Function, Time-based Function

### Examples

 
  ```tsx title="Cumulative sum of sales amount by date."
  sales_transactions | running_total(sales_transactions.amount, sales_transactions.date) 
  ```
  

 
  ```tsx title="Cumulative total of quantity ordered over time."
  orders | running_total(orders.quantity, orders.order_date) 
  ```
  

 
  ```tsx title="Running total of average income over specified time periods."
  revenue_data | summarize(avg(revenue_data.income)) | running_total(revenue_data.income, revenue_data.time_period) 
  ```
  

### Inputs


 - measure (measure: required): The measure to calculate the running total for.
 - running_dimension (dimension: required): The dimension over which to run the total.

### Output


A running total of the specified measure.

### Learn more

[Learn more](https://docs.holistics.io/as-code/reference/running-total)



## period_to_date

### Syntax


period_to_date(measure, date_part, date_dimension)

### Description


Calculates a cumulative period to date measure.

### Tags


AQL Function, Metric Function, Time-based Function

### Examples

 
  ```tsx title="Cumulative revenue calculated from the beginning of the month to the specified date."
  financials | period_to_date(financials.revenue, 'month', financials.revenue_date) 
  ```
  

 
  ```tsx title="Cumulative transaction amount from the start of the quarter."
  transactions | period_to_date(transactions.amount, 'quarter', transactions.transaction_date) 
  ```
  

 
  ```tsx title="Period to date total of completed transactions within the year."
  income_data | filter(status == "completed") | period_to_date(income_data.total, 'year', income_data.date) 
  ```
  

### Inputs


 - measure (measure: required): The measure to aggregate up to the current period date.
 - date_part (string: required): The granularity of time to calculate ('day', 'month', 'quarter', 'year').
 - date_dimension (dimension: required): The date dimension to calculate the period to date for.

### Output


A cumulative period to date measure.

### Learn more

[Learn more](https://docs.holistics.io/as-code/reference/period-to-date)



## exact_period

### Syntax


exact_period(measure, time_dimension, time_range)

### Description


Calculates a measure in a custom time period.

### Tags


AQL Function, Metric Function, Time-based Function

### Examples

 
  ```tsx title="Calculates total expenses in the given date range."
  expenses | exact_period(expenses.cost, expenses.date, ["2023-01-01", "2023-06-30"]) 
  ```
  

 
  ```tsx title="Sum of quantities sold in April 2023."
  sales | exact_period(sales.quantity, sales.sale_date, ["2023-04-01", "2023-04-30"]) 
  ```
  

 
  ```tsx title="Profit for the APAC region for the year 2022."
  finance | filter(region == "APAC") | exact_period(finance.profit, finance.time, ["2022-01-01", "2022-12-31"]) 
  ```
  

### Inputs


 - measure (measure: required): The measure to calculate the exact period for.
 - time_dimension (dimension: required): The time dimension to filter across the time range.
 - time_range (array of dates: required): Two-element array specifying the start and end date of the range.

### Output


The measure calculated within the defined time range.

### Learn more

[Learn more](https://docs.holistics.io/as-code/reference/exact-period)



## relative_period

### Syntax


relative_period(measure, time_dimension, interval)

### Description


Calculates a measure within a relative time period.

### Tags


AQL Function, Metric Function, Time-based Function

### Examples

 
  ```tsx title="Sum of budget amount from the last 30 days."
  budget | relative_period(budget.amount, budget.date, "last_30_days") 
  ```
  

 
  ```tsx title="Transaction value for the upcoming week."
  transactions | relative_period(transactions.value, transactions.date, "next_week") 
  ```
  

 
  ```tsx title="Total cost of shipped orders in the previous year."
  orders | filter(status == "shipped") | relative_period(orders.total_cost, orders.order_date, "last_year") 
  ```
  

### Inputs


 - measure (measure: required): The measure to calculate the relative period for.
 - time_dimension (dimension: required): The time dimension over which the interval is applied.
 - interval (string: required): A string defining the relative time period (e.g., 'yesterday', 'last_30_days', 'next_week').

### Output


The measure calculated over the relative time period.

### Learn more

[Learn more](https://docs.holistics.io/as-code/reference/relative-period)



## trailing_period

### Syntax


trailing_period(measure, date_dimension, periods)

### Description


Calculates a measure in trailing periods.

### Tags


AQL Function, Metric Function, Time-based Function

### Examples

 
  ```tsx title="Calculates profit margin over the trailing 7 days."
  profits | trailing_period(profits.margin, profits.day, 7) 
  ```
  

 
  ```tsx title="Sum of units produced in the trailing 12 months."
  production | trailing_period(production.units, production.production_date, 12) 
  ```
  

 
  ```tsx title="Stock level of electronics over the last 4 periods."
  inventory | filter(category == "electronics") | trailing_period(inventory.stock, inventory.update_date, 4) 
  ```
  

### Inputs


 - measure (measure: required): The measure to calculate over the trailing periods.
 - date_dimension (dimension: required): The date dimension for the trailing period calculation.
 - periods (number: required): The number of periods to look back.

### Output


The measure calculated over the last specified number of periods.

### Learn more

[Learn more](https://docs.holistics.io/as-code/reference/trailing_period)



## rank

### Syntax


rank(order_by_expression)

### Description


Assigns a rank to each row within a partition of a result set.

### Tags


AQL Function, Metric Function, Window Function

### Examples

 
  ```tsx title="Assigns rank based on price within each product category."
  products | rank(products.price) 
  ```
  

 
  ```tsx title="Rank employees by salary in their respective departments."
  employees | rank(employees.salary) 
  ```
  

 
  ```tsx title="Ranks average revenue within specified partitions."
  orders | summarize(avg(orders.revenue)) | rank(orders.revenue) 
  ```
  

### Inputs


 - order_by_expression (expression: required): The expression based on which the rank is assigned.

### Output


The rank number for each row.

### Learn more

[Learn more](https://docs.holistics.io/as-code/reference/rank)



## dense_rank

### Syntax


dense_rank(order_by_expression)

### Description


Similar to rank but leaves gaps in rank values.

### Tags


AQL Function, Metric Function, Window Function

### Examples

 
  ```tsx title="Assigns a dense rank to sales amount across regions."
  sales | dense_rank(sales.amount) 
  ```
  

 
  ```tsx title="Rank inventory levels within warehouses without gaps."
  inventory | dense_rank(inventory.level) 
  ```
  

 
  ```tsx title="Dense rank scores for performance summaries."
  performance | summarize(sum(performance.score)) | dense_rank(performance.score) 
  ```
  

### Inputs


 - order_by_expression (expression: required): The expression to determine the rank without gaps.

### Output


The dense rank number for each row.

### Learn more

[Learn more](https://docs.holistics.io/as-code/reference/dense_rank)



## previous

### Syntax


previous(field)

### Description


Returns the previous value of the field in the partition.

### Tags


AQL Function, Metric Function, Window Function

### Examples

 
  ```tsx title="Gets the previous sales amount in the ordered list."
  sales | previous(sales.amount) 
  ```
  

 
  ```tsx title="Access the previous attendance count."
  attendance | previous(attendance.count) 
  ```
  

 
  ```tsx title="Previous maximum value from metrics."
  metrics | summarize(max(metrics.value)) | previous(metrics.value) 
  ```
  

### Inputs


 - field (field: required): The field to retrieve the previous value from.

### Output


The previous value of the specified field.

### Learn more

[Learn more](https://docs.holistics.io/as-code/reference/previous)



## next

### Syntax


next(field)

### Description


Returns the next value of the field in the partition.

### Tags


AQL Function, Metric Function, Window Function

### Examples

 
  ```tsx title="Gets the next transaction value in sequence."
  transactions | next(transactions.value) 
  ```
  

 
  ```tsx title="Access the next rating score in the list."
  ratings | next(ratings.score) 
  ```
  

 
  ```tsx title="Average of the next metric values."
  analytics | summarize(avg(analytics.metric)) | next(analytics.metric) 
  ```
  

### Inputs


 - field (field: required): The field to retrieve the next value from.

### Output


The next value of the specified field.

### Learn more

[Learn more](https://docs.holistics.io/as-code/reference/next)



## window_sum

### Syntax


window_sum(measure)

### Description


Calculates the sum of a measure over a partition.

### Tags


AQL Function, Metric Function, Window Function

### Examples

 
  ```tsx title="Sum of total sales in each group."
  sales_data | window_sum(sales_data.total_sales) 
  ```
  

 
  ```tsx title="Calculates the sum of allocated funds per department."
  budget | window_sum(budget.allocated_funds) 
  ```
  

 
  ```tsx title="Aggregated revenue sum within defined partitions."
  revenue | summarize(sum(revenue.amount)) | window_sum(revenue.amount) 
  ```
  

### Inputs


 - measure (measure: required): The measure to sum over the window.

### Output


The sum of the measure over the window.

### Learn more

[Learn more](https://docs.holistics.io/as-code/reference/window_sum)



## window_avg

### Syntax


window_avg(measure)

### Description


Calculates the average of a measure over a partition.

### Tags


AQL Function, Metric Function, Window Function

### Examples

 
  ```tsx title="Average of value across all data points within the window."
  metrics | window_avg(metrics.value) 
  ```
  

 
  ```tsx title="Average profit per category in sales report."
  sales_report | window_avg(sales_report.profit) 
  ```
  

 
  ```tsx title="Average cost in each expense category."
  expenses | summarize(avg(expenses.cost)) | window_avg(expenses.cost) 
  ```
  

### Inputs


 - measure (measure: required): The measure to average over the window.

### Output


The average of the measure over the window.

### Learn more

[Learn more](https://docs.holistics.io/as-code/reference/window_avg)



## window_min

### Syntax


window_min(measure)

### Description


Finds the minimum value of a measure over a partition.

### Tags


AQL Function, Metric Function, Window Function

### Examples

 
  ```tsx title="Minimum score found in each category."
  performance_data | window_min(performance_data.score) 
  ```
  

 
  ```tsx title="Minimum temperature reading per day."
  temperatures | window_min(temperatures.reading) 
  ```
  

 
  ```tsx title="Minimum rate in summarized metrics."
  metrics | summarize(min(metrics.rate)) | window_min(metrics.rate) 
  ```
  

### Inputs


 - measure (measure: required): The measure to find the minimum over the window.

### Output


The minimum value of the measure over the window.

### Learn more

[Learn more](https://docs.holistics.io/as-code/reference/window_min)



## window_max

### Syntax


window_max(measure)

### Description


Finds the maximum value of a measure over a partition.

### Tags


AQL Function, Metric Function, Window Function

### Examples

 
  ```tsx title="Maximum revenue recorded in each period."
  sales_figures | window_max(sales_figures.revenue) 
  ```
  

 
  ```tsx title="Maximum quantity available per warehouse."
  inventory_levels | window_max(inventory_levels.quantity) 
  ```
  

 
  ```tsx title="Maximum output in analysis summaries."
  analysis | summarize(max(analysis.output)) | window_max(analysis.output) 
  ```
  

### Inputs


 - measure (measure: required): The measure to find the maximum over the window.

### Output


The maximum value of the measure over the window.

### Learn more

[Learn more](https://docs.holistics.io/as-code/reference/window_max)



## window_count

### Syntax


window_count(measure)

### Description


Counts the number of non-null input values within a window.

### Tags


AQL Function, Metric Function, Window Function

### Examples

 
  ```tsx title="Counts the number of purchases per customer group."
  customer_data | window_count(customer_data.purchase_id) 
  ```
  

 
  ```tsx title="Total page views for each product listed."
  product_views | window_count(product_views.page_view) 
  ```
  

 
  ```tsx title="Total user sessions in summarized data."
  sessions | summarize(count(sessions.user_id)) | window_count(sessions.user_id) 
  ```
  

### Inputs


 - measure (measure: required): The measure to count over the window.

### Output


The count of non-null values over the window.

### Learn more

[Learn more](https://docs.holistics.io/as-code/reference/window_count)



## window_stdev

### Syntax


window_stdev(measure)

### Description


Calculates the sample standard deviation over a partition.

### Tags


AQL Function, Metric Function, Window Function

### Examples

 
  ```tsx title="Standard deviation of prices in each category."
  prices | window_stdev(prices.amount) 
  ```
  

 
  ```tsx title="Standard deviation of test scores within classes."
  test_scores | window_stdev(test_scores.marks) 
  ```
  

 
  ```tsx title="Standard deviation of metric values in summarized data."
  calculations | summarize(stdev(calculations.metric)) | window_stdev(calculations.metric) 
  ```
  

### Inputs


 - measure (measure: required): The measure to calculate the sample standard deviation over the window.

### Output


The sample standard deviation of the measure over the window.

### Learn more

[Learn more](https://docs.holistics.io/as-code/reference/window_stdev)



## window_stdevp

### Syntax


window_stdevp(measure)

### Description


Calculates the population standard deviation over a partition.

### Tags


AQL Function, Metric Function, Window Function

### Examples

 
  ```tsx title="Population standard deviation of values in the dataset."
  dataset | window_stdevp(dataset.value) 
  ```
  

 
  ```tsx title="Population standard deviation of scores per grade level."
  grades | window_stdevp(grades.score) 
  ```
  

 
  ```tsx title="Population standard deviation of attribute in summarized data."
  data | summarize(stdevp(data.attribute)) | window_stdevp(data.attribute) 
  ```
  

### Inputs


 - measure (measure: required): The measure to calculate the population standard deviation over the window.

### Output


The population standard deviation of the measure over the window.

### Learn more

[Learn more](https://docs.holistics.io/as-code/reference/window_stdevp)



## window_var

### Syntax


window_var(measure)

### Description


Calculates the sample variance over a partition.

### Tags


AQL Function, Metric Function, Window Function

### Examples

 
  ```tsx title="Sample variance of closing stock prices."
  stock_prices | window_var(stock_prices.closing_value) 
  ```
  

 
  ```tsx title="Sample variance of return percentages across portfolios."
  returns | window_var(returns.percentage) 
  ```
  

 
  ```tsx title="Sample variance of outcomes in projects."
  project_data | summarize(var(project_data.outcome)) | window_var(project_data.outcome) 
  ```
  

### Inputs


 - measure (measure: required): The measure to calculate the sample variance over the window.

### Output


The sample variance of the measure over the window.

### Learn more

[Learn more](https://docs.holistics.io/as-code/reference/window_var)



## window_varp

### Syntax


window_varp(measure)

### Description


Calculates the population variance over a partition.

### Tags


AQL Function, Metric Function, Window Function

### Examples

 
  ```tsx title="Population variance of projection data in forecasts."
  forecasts | window_varp(forecasts.projection) 
  ```
  

 
  ```tsx title="Population variance of ratings within evaluations."
  evaluations | window_varp(evaluations.rating) 
  ```
  

 
  ```tsx title="Population variance of assessments."
  summary | summarize(varp(summary.assessment)) | window_varp(summary.assessment) 
  ```
  

### Inputs


 - measure (measure: required): The measure to calculate the population variance over the window.

### Output


The population variance of the measure over the window.

### Learn more

[Learn more](https://docs.holistics.io/as-code/reference/window_varp)



## count

### Syntax


count(field)

### Description


Counts the total number of items in a group, not including NULL values.

### Tags


AQL Function, Aggregation Function

### Examples

 
  ```tsx title="Counts total items"
  orders | count(orders.id) 
  ```
  

 
  ```tsx title="Counts total items where country is USA"
  orders | filter(orders.country == 'USA') | count(orders.id) 
  ```
  

 
  ```tsx title="Counts total items after joining tables"
  customers | join(orders, customers.id == orders.customer_id) | count(orders.id) 
  ```
  

 
  ```tsx title="Counts total items per region"
  orders | group_by(orders.region) | count(orders.id) 
  ```
  

 
  ```tsx title="Count completed orders per customer"
  orders | filter(orders.status == 'completed') | group_by(orders.customer_id) | count(orders.id) 
  ```
  

### Inputs


 - field (field: required): Field to count non-null values.

### Output


Total count of items.

### Learn more

[Learn more](/as-code/reference/aggregator-functions#count)



## count_if

### Syntax


count_if(condition)

### Description


Counts total rows from one table that satisfy the given condition.

### Tags


AQL Function, Aggregation Function

### Examples

 
  ```tsx title="Counts orders where country is Vietnam"
  orders | count_if(orders.country == 'Vietnam') 
  ```
  

 
  ```tsx title="Counts customers older than 30"
  customers | count_if(customers.age > 30) 
  ```
  

 
  ```tsx title="Counts employees in Sales department"
  employees | join(departments, employees.dept_id == departments.id) | count_if(departments.name == 'Sales') 
  ```
  

 
  ```tsx title="Counts completed orders with amount greater than 100"
  orders | filter(orders.status == 'completed') | count_if(orders.amount > 100) 
  ```
  

 
  ```tsx title="Counts small orders in USA per region"
  orders | group_by(orders.region) | count_if(orders.amount < 50 && orders.country == 'USA') 
  ```
  

### Inputs


 - condition (condition: required): Condition to filter rows.

### Output


Total count of rows satisfying condition.

### Learn more

[Learn more](/as-code/reference/aggregator-functions#count)



## count_distinct

### Syntax


count_distinct(field)

### Description


Counts the total number of distinct items in a group, not including NULL values.

### Tags


AQL Function, Aggregation Function

### Examples

 
  ```tsx title="Counts unique customers"
  orders | count_distinct(orders.customer_id) 
  ```
  

 
  ```tsx title="Counts unique product categories"
  products | count_distinct(products.category) 
  ```
  

 
  ```tsx title="Counts distinct customers in USA"
  customers | filter(customers.country == 'USA') | count_distinct(customers.id) 
  ```
  

 
  ```tsx title="Counts distinct departments"
  employees | join(departments, employees.dept_id == departments.id) | count_distinct(departments.name) 
  ```
  

 
  ```tsx title="Counts distinct products per region"
  orders | group_by(orders.region) | count_distinct(orders.product_id) 
  ```
  

### Inputs


 - field (field: required): Field to count distinct non-null values.

### Output


Total count of distinct items.

### Learn more

[Learn more](/as-code/reference/aggregator-functions#countdistinct)



## average

### Syntax


average(field)

### Description


Averages the values of items in a group, not including NULL values.

### Tags


AQL Function, Aggregation Function

### Examples

 
  ```tsx title="Average order amount"
  orders | average(orders.amount) 
  ```
  

 
  ```tsx title="Average product price"
  products | average(products.price) 
  ```
  

 
  ```tsx title="Average quantity of orders in USA"
  orders | filter(orders.country == 'USA') | average(orders.quantity) 
  ```
  

 
  ```tsx title="Average salary"
  employees | join(salaries, employees.id == salaries.employee_id) | average(salaries.amount) 
  ```
  

 
  ```tsx title="Average order amount per region"
  orders | group_by(orders.region) | average(orders.amount) 
  ```
  

### Inputs


 - field (field: required): Field to average values.

### Output


Average value of items.

### Learn more

[Learn more](/as-code/reference/aggregator-functions#average)



## min

### Syntax


min(field)

### Description


Computes the item in the group with the smallest numeric value.

### Tags


AQL Function, Aggregation Function

### Examples

 
  ```tsx title="Minimum order amount"
  orders | min(orders.amount) 
  ```
  

 
  ```tsx title="Minimum product price"
  products | min(products.price) 
  ```
  

 
  ```tsx title="Minimum order quantity in USA"
  orders | filter(orders.country == 'USA') | min(orders.quantity) 
  ```
  

 
  ```tsx title="Minimum salary"
  employees | join(salaries, employees.id == salaries.employee_id) | min(salaries.amount) 
  ```
  

 
  ```tsx title="Minimum order amount per region"
  orders | group_by(orders.region) | min(orders.amount) 
  ```
  

### Inputs


 - field (field: required): Field to determine minimum value.

### Output


Smallest numeric value.

### Learn more

[Learn more](/as-code/reference/aggregator-functions#min)



## max

### Syntax


max(field)

### Description


Computes the item in the group with the largest numeric value.

### Tags


AQL Function, Aggregation Function

### Examples

 
  ```tsx title="Maximum order amount"
  orders | max(orders.amount) 
  ```
  

 
  ```tsx title="Maximum product price"
  products | max(products.price) 
  ```
  

 
  ```tsx title="Maximum order quantity in USA"
  orders | filter(orders.country == 'USA') | max(orders.quantity) 
  ```
  

 
  ```tsx title="Maximum salary"
  employees | join(salaries, employees.id == salaries.employee_id) | max(salaries.amount) 
  ```
  

 
  ```tsx title="Maximum order amount per region"
  orders | group_by(orders.region) | max(orders.amount) 
  ```
  

### Inputs


 - field (field: required): Field to determine maximum value.

### Output


Largest numeric value.

### Learn more

[Learn more](/as-code/reference/aggregator-functions#max)



## sum

### Syntax


sum(field)

### Description


Sums the total number of items in a group, not including NULL values.

### Tags


AQL Function, Aggregation Function

### Examples

 
  ```tsx title="Total order amount"
  orders | sum(orders.amount) 
  ```
  

 
  ```tsx title="Total product prices"
  products | sum(products.price) 
  ```
  

 
  ```tsx title="Total quantity of orders in USA"
  orders | filter(orders.country == 'USA') | sum(orders.quantity) 
  ```
  

 
  ```tsx title="Total salary amount"
  employees | join(salaries, employees.id == salaries.employee_id) | sum(salaries.amount) 
  ```
  

 
  ```tsx title="Total order amount per region"
  orders | group_by(orders.region) | sum(orders.amount) 
  ```
  

### Inputs


 - field (field: required): Field to sum values.

### Output


Sum of values.

### Learn more

[Learn more](/as-code/reference/aggregator-functions#sum)



## median

### Syntax


median(field)

### Description


Computes the median of an expression, which is the value that the values in the expression are below 50% of the time.

### Tags


AQL Function, Aggregation Function

### Examples

 
  ```tsx title="Median order amount"
  orders | median(orders.amount) 
  ```
  

 
  ```tsx title="Median product price"
  products | median(products.price) 
  ```
  

 
  ```tsx title="Median order quantity in USA"
  orders | filter(orders.country == 'USA') | median(orders.quantity) 
  ```
  

 
  ```tsx title="Median salary"
  employees | join(salaries, employees.id == salaries.employee_id) | median(salaries.amount) 
  ```
  

 
  ```tsx title="Median order amount per region"
  orders | group_by(orders.region) | median(orders.amount) 
  ```
  

### Inputs


 - field (field: required): Field to compute median value.

### Output


Median value.

### Learn more

[Learn more](/as-code/reference/aggregator-functions#median)



## stdev

### Syntax


stdev(field)

### Description


Returns the standard deviation (sample) of the column created by expression unless expression defines a column of lists, in which case returns the standard deviation (sample) of each list.

### Tags


AQL Function, Aggregation Function

### Examples

 
  ```tsx title="Standard deviation of order amounts"
  orders | stdev(orders.amount) 
  ```
  

 
  ```tsx title="Standard deviation of product prices"
  products | stdev(products.price) 
  ```
  

 
  ```tsx title="Standard deviation of order quantities in USA"
  orders | filter(orders.country == 'USA') | stdev(orders.quantity) 
  ```
  

 
  ```tsx title="Standard deviation of salaries"
  employees | join(salaries, employees.id == salaries.employee_id) | stdev(salaries.amount) 
  ```
  

 
  ```tsx title="Standard deviation of order amounts per region"
  orders | group_by(orders.region) | stdev(orders.amount) 
  ```
  

### Inputs


 - field (field: required): Field to compute sample standard deviation.

### Output


Standard deviation (sample).

### Learn more

[Learn more](/as-code/reference/aggregator-functions#stdev)



## stdevp

### Syntax


stdevp(field)

### Description


Returns the standard deviation (population) of the column created by expression unless expression defines a column of lists, in which case returns the standard deviation (population) of each list.

### Tags


AQL Function, Aggregation Function

### Examples

 
  ```tsx title="Population standard deviation of order amounts"
  orders | stdevp(orders.amount) 
  ```
  

 
  ```tsx title="Population standard deviation of product prices"
  products | stdevp(products.price) 
  ```
  

 
  ```tsx title="Population standard deviation of order quantities in USA"
  orders | filter(orders.country == 'USA') | stdevp(orders.quantity) 
  ```
  

 
  ```tsx title="Population standard deviation of salaries"
  employees | join(salaries, employees.id == salaries.employee_id) | stdevp(salaries.amount) 
  ```
  

 
  ```tsx title="Population standard deviation of order amounts per region"
  orders | group_by(orders.region) | stdevp(orders.amount) 
  ```
  

### Inputs


 - field (field: required): Field to compute population standard deviation.

### Output


Standard deviation (population).

### Learn more

[Learn more](/as-code/reference/aggregator-functions#stdevp)



## var

### Syntax


var(field)

### Description


Returns the variance (sample) of the column created by expression unless expression defines a column of lists, in which case returns the variance (sample) of each list.

### Tags


AQL Function, Aggregation Function

### Examples

 
  ```tsx title="Sample variance of order amounts"
  orders | var(orders.amount) 
  ```
  

 
  ```tsx title="Sample variance of product prices"
  products | var(products.price) 
  ```
  

 
  ```tsx title="Sample variance of order quantities in USA"
  orders | filter(orders.country == 'USA') | var(orders.quantity) 
  ```
  

 
  ```tsx title="Sample variance of salaries"
  employees | join(salaries, employees.id == salaries.employee_id) | var(salaries.amount) 
  ```
  

 
  ```tsx title="Sample variance of order amounts per region"
  orders | group_by(orders.region) | var(orders.amount) 
  ```
  

### Inputs


 - field (field: required): Field to compute sample variance.

### Output


Variance (sample).

### Learn more

[Learn more](/as-code/reference/aggregator-functions#var)



## case when

### Syntax


case(when: condition, then: value, else: value)

### Description


Goes through conditions and returns a value when the first condition is met (like an IF-THEN-ELSE statement).

### Tags


AQL Function, Logical Function

### Examples

 
  ```tsx title="Returns 'Complete' if status is 'completed'."
  orders | case(when: orders.status == 'completed', then: 'Complete', else: 'Incomplete') 
  ```
  

 
  ```tsx title="Returns 'High' if amount is greater than 100."
  orders | case(when: orders.amount > 100, then: 'High', else: 'Low') 
  ```
  

 
  ```tsx title="Categorizes customers as 'Adult' or 'Minor'."
  customers | case(when: customers.age >= 18, then: 'Adult', else: 'Minor') 
  ```
  

 
  ```tsx title="Categorizes sales as 'Top' based on region and amount."
  sales | case(when: sales.region == 'North' && sales.amount > 500, then: 'Top', else: 'Standard') 
  ```
  

 
  ```tsx title="Gives a 10% raise to Managers."
  employees | case(when: employees.role == 'Manager', then: employees.salary * 1.1, else: employees.salary) 
  ```
  

### Inputs


 - condition (condition: required): Condition to evaluate.
 - value (value: required): Value if condition is met.
 - value (value: optional): Value if condition is not met.

### Output


Returns value based on condition.

### Learn more

[Learn more](/as-code/reference/logical-functions#case-when)



## and

### Syntax


and(condition1, condition2, [,...])

### Description


Compares between two or more Booleans as expression and returns true when all conditions are true.

### Tags


AQL Function, Logical Function

### Examples

 
  ```tsx title="Returns true if status is 'completed' and amount is greater than 100."
  orders | and(orders.status == 'completed', orders.amount > 100) 
  ```
  

 
  ```tsx title="Returns true if age is over 30 and country is USA."
  customers | and(customers.age > 30, customers.country == 'USA') 
  ```
  

 
  ```tsx title="Returns true if product is in stock and category is Electronics."
  products | and(products.in_stock, products.category == 'Electronics') 
  ```
  

 
  ```tsx title="Returns true if salary is more than 50000 and years of service is over 10."
  employees | and(employees.salary > 50000, employees.years_of_service > 10) 
  ```
  

 
  ```tsx title="Returns true for sales over 200 in East region after 2023-01-01."
  sales | and(sales.amount > 200, sales.region == 'East', sales.date > '2023-01-01') 
  ```
  

### Inputs


 - condition1 (condition: required): First condition to evaluate.
 - condition2 (condition: required): Additional condition(s) to evaluate.

### Output


True if all conditions are true.

### Learn more

[Learn more](/as-code/reference/logical-functions#and)



## or

### Syntax


or(condition1, condition2, [,...])

### Description


Compares two or more Booleans as expression and returns true when at least one condition is true.

### Tags


AQL Function, Logical Function

### Examples

 
  ```tsx title="Returns true if status is 'pending' or amount is over 200."
  orders | or(orders.status == 'pending', orders.amount > 200) 
  ```
  

 
  ```tsx title="Returns true if city is New York or age is below 25."
  customers | or(customers.city == 'New York', customers.age < 25) 
  ```
  

 
  ```tsx title="Returns true if the product is on sale or in Home category."
  products | or(products.on_sale, products.category == 'Home') 
  ```
  

 
  ```tsx title="Returns true if role is Intern or years of service is below 1."
  employees | or(employees.role == 'Intern', employees.years_of_service < 1) 
  ```
  

 
  ```tsx title="Returns true for sales over 500, or in West region, or before 2023-01-01."
  sales | or(sales.amount > 500, sales.region == 'West', sales.date < '2023-01-01') 
  ```
  

### Inputs


 - condition1 (condition: required): First condition to evaluate.
 - condition2 (condition: required): Additional condition(s) to evaluate.

### Output


True if at least one condition is true.

### Learn more

[Learn more](/as-code/reference/logical-functions#or)



## not

### Syntax


not(field)

### Description


Takes a single Boolean as an argument and inverts it.

### Tags


AQL Function, Logical Function

### Examples

 
  ```tsx title="Inverts the completed status of orders."
  orders | not(orders.completed) 
  ```
  

 
  ```tsx title="Inverts the VIP status of customers."
  customers | not(customers.vip) 
  ```
  

 
  ```tsx title="Inverts the availability of products."
  products | not(products.available) 
  ```
  

 
  ```tsx title="Inverts the active status of employees."
  employees | not(employees.active) 
  ```
  

 
  ```tsx title="Inverts the validity of sales."
  sales | not(sales.valid) 
  ```
  

### Inputs


 - field (field: required): Boolean field to invert.

### Output


Inverted Boolean value.

### Learn more

[Learn more](/as-code/reference/logical-functions#not)



## is

### Syntax


is(field)

### Description


Evaluates the given statement and returns either True or False.

### Tags


AQL Function, Logical Function

### Examples

 
  ```tsx title="Returns true if orders are shipped."
  orders | is(orders.shipped) 
  ```
  

 
  ```tsx title="Returns true if customers are active."
  customers | is(customers.active) 
  ```
  

 
  ```tsx title="Returns true if products are featured."
  products | is(products.featured) 
  ```
  

 
  ```tsx title="Returns true if employees are permanent."
  employees | is(employees.permanent) 
  ```
  

 
  ```tsx title="Returns true if sales are confirmed."
  sales | is(sales.confirmed) 
  ```
  

### Inputs


 - field (field: required): Boolean field to evaluate.

### Output


True or False based on field evaluation.

### Learn more

[Learn more](/as-code/reference/logical-functions#is)



## in

### Syntax


in(field, value1, value2, [,...])

### Description


Takes a field expression and a list of values. Returns true if that list of values contains the value of that field expression.

### Tags


AQL Function, Logical Function

### Examples

 
  ```tsx title="Returns true if status is 'pending' or 'completed'."
  orders | in(orders.status, 'pending', 'completed') 
  ```
  

 
  ```tsx title="Returns true if city is New York or Los Angeles."
  customers | in(customers.city, 'New York', 'Los Angeles') 
  ```
  

 
  ```tsx title="Returns true if category is Electronics or Furniture."
  products | in(products.category, 'Electronics', 'Furniture') 
  ```
  

 
  ```tsx title="Returns true if role is Manager or Engineer."
  employees | in(employees.role, 'Manager', 'Engineer') 
  ```
  

 
  ```tsx title="Returns true if region is East, West or North."
  sales | in(sales.region, 'East', 'West', 'North') 
  ```
  

### Inputs


 - field (field: required): Field for which values should be checked.
 - value1 (value: required): First value to check against.
 - value2 (value: optional): Additional values to check against.

### Output


True if field value is in the list of values.

### Learn more

[Learn more](/as-code/reference/logical-functions#in)



## epoch

### Syntax


epoch(dateOrDatetime)

### Description


Returns a Unix timestamp which is the number of seconds that have elapsed since ‘1970-01-01 00:00:00’ UTC.

### Tags


AQL Function, Time Intelligence Function

### Examples

 
  ```tsx title="Converts creation date to Unix timestamp."
  orders | mutate(epoch_created = epoch(orders.created_at)) 
  ```
  

 
  ```tsx title="Converts event time to Unix timestamp."
  timestamps | mutate(epoch_time = epoch(timestamps.event_time)) 
  ```
  

 
  ```tsx title="Converts signup date to Unix timestamp after join."
  users | join(profiles, users.signup_date == profiles.created_at) | mutate(epoch_signup = epoch(users.signup_date)) 
  ```
  

 
  ```tsx title="Filters orders created after 2021."
  orders | filter(epoch(orders.created_at) > 1609459200) 
  ```
  

 
  ```tsx title="Groups products by category and converts launch date to Unix timestamp."
  products | group_by(products.category) | mutate(epoch_launch = epoch(products.launch_date)) 
  ```
  

### Inputs


 - dateOrDatetime (date/datetime: required): Date or datetime value to convert to Unix timestamp.

### Output


Unix timestamp as number of seconds since 1970-01-01 00:00:00 UTC.

### Learn more

[Learn more](/as-code/reference/time-intelligence-functions#epoch)



## date_trunc

### Syntax


date_trunc(datetime, datetimePart)

### Description


Truncates a datetime value to the granularity of datetime_part.

### Tags


AQL Function, Time Intelligence Function

### Examples

 
  ```tsx title="Truncates datetime to start of the day."
  orders | mutate(day_start = date_trunc(orders.created_at, 'day')) 
  ```
  

 
  ```tsx title="Truncates sale date to start of the month."
  sales | mutate(month_start = date_trunc(sales.sale_date, 'month')) 
  ```
  

 
  ```tsx title="Filters appointments starting from the beginning of the hour after 2023."
  appointments | filter(date_trunc(appointments.start_time, 'hour') >= '2023-01-01 00:00:00') 
  ```
  

 
  ```tsx title="Truncates event timestamp to start of the week."
  events | mutate(week_start = date_trunc(events.timestamp, 'week')) 
  ```
  

 
  ```tsx title="Groups logs by category and truncates entry time to start of the year."
  logs | group_by(logs.category) | mutate(year_start = date_trunc(logs.entry_time, 'year')) 
  ```
  

### Inputs


 - datetime (datetime: required): Datetime value to truncate.
 - datetimePart (string: required): Defines which part to truncate, like 'day', 'month', 'year'.

### Output


Datetime truncated to the specified part granularity.

### Learn more

[Learn more](/as-code/reference/time-intelligence-functions#date_trunc)



## day

### Syntax


day()

### Description


Truncates a datetime to the day granularity.

### Tags


AQL Function, Time Intelligence Function

### Examples

 
  ```tsx title="Truncates created at datetime to day."
  orders | mutate(day_part = day(orders.created_at)) 
  ```
  

 
  ```tsx title="Extract the day part from sale time."
  sales | mutate(day_of_sale = day(sales.sale_time)) 
  ```
  

 
  ```tsx title="Groups logs by day of timestamp."
  logs | group_by(day(logs.timestamp)) | summarize(count = count(logs.id)) 
  ```
  

 
  ```tsx title="Filters events on a specific day."
  events | filter(day(events.event_date) == '2023-01-01') 
  ```
  

 
  ```tsx title="Joins appointments on the day they are booked with doctor availability."
  appointments | join(doctors, day(appointments.booked_on) == day(doctors.available_on)) 
  ```
  

### Inputs



### Output


Truncated date to the day part.

### Learn more

[Learn more](/as-code/reference/time-intelligence-functions#day)



## month

### Syntax


month()

### Description


Truncates a datetime to the month granularity.

### Tags


AQL Function, Time Intelligence Function

### Examples

 
  ```tsx title="Truncates created at datetime to month."
  orders | mutate(month_part = month(orders.created_at)) 
  ```
  

 
  ```tsx title="Extract the month part from sale time."
  sales | mutate(month_of_sale = month(sales.sale_time)) 
  ```
  

 
  ```tsx title="Groups logs by month of timestamp."
  logs | group_by(month(logs.timestamp)) | summarize(count = count(logs.id)) 
  ```
  

 
  ```tsx title="Filters events in a specific month."
  events | filter(month(events.event_date) == '2023-01') 
  ```
  

 
  ```tsx title="Joins appointments on the month they are booked with doctor availability."
  appointments | join(doctors, month(appointments.booked_on) == month(doctors.available_on)) 
  ```
  

### Inputs



### Output


Truncated date to the month part.

### Learn more

[Learn more](/as-code/reference/time-intelligence-functions#month)



## year

### Syntax


year()

### Description


Truncates a datetime to the year granularity.

### Tags


AQL Function, Time Intelligence Function

### Examples

 
  ```tsx title="Truncates created at datetime to year."
  orders | mutate(year_part = year(orders.created_at)) 
  ```
  

 
  ```tsx title="Extract the year part from sale time."
  sales | mutate(year_of_sale = year(sales.sale_time)) 
  ```
  

 
  ```tsx title="Groups logs by year of timestamp."
  logs | group_by(year(logs.timestamp)) | summarize(count = count(logs.id)) 
  ```
  

 
  ```tsx title="Filters events in a specific year."
  events | filter(year(events.event_date) == 2023) 
  ```
  

 
  ```tsx title="Joins appointments on the year they are booked with doctor availability."
  appointments | join(doctors, year(appointments.booked_on) == year(doctors.available_on)) 
  ```
  

### Inputs



### Output


Truncated date to the year part.

### Learn more

[Learn more](/as-code/reference/time-intelligence-functions#year)



## quarter

### Syntax


quarter()

### Description


Truncates a datetime to the quarter granularity.

### Tags


AQL Function, Time Intelligence Function

### Examples

 
  ```tsx title="Truncates created at datetime to quarter."
  orders | mutate(quarter_part = quarter(orders.created_at)) 
  ```
  

 
  ```tsx title="Extract the quarter part from sale time."
  sales | mutate(quarter_of_sale = quarter(sales.sale_time)) 
  ```
  

 
  ```tsx title="Groups logs by quarter of timestamp."
  logs | group_by(quarter(logs.timestamp)) | summarize(count = count(logs.id)) 
  ```
  

 
  ```tsx title="Filters events in the first quarter."
  events | filter(quarter(events.event_date) == 1) 
  ```
  

 
  ```tsx title="Joins appointments on the quarter they are booked with doctor availability."
  appointments | join(doctors, quarter(appointments.booked_on) == quarter(doctors.available_on)) 
  ```
  

### Inputs



### Output


Truncated date to the quarter part.

### Learn more

[Learn more](/as-code/reference/time-intelligence-functions#quarter)



## week

### Syntax


week()

### Description


Truncates a datetime to the week granularity.

### Tags


AQL Function, Time Intelligence Function

### Examples

 
  ```tsx title="Truncates created at datetime to week."
  orders | mutate(week_part = week(orders.created_at)) 
  ```
  

 
  ```tsx title="Extract the week part from sale time."
  sales | mutate(week_of_sale = week(sales.sale_time)) 
  ```
  

 
  ```tsx title="Groups logs by week of timestamp."
  logs | group_by(week(logs.timestamp)) | summarize(count = count(logs.id)) 
  ```
  

 
  ```tsx title="Filters events in the 35th week."
  events | filter(week(events.event_date) == 35) 
  ```
  

 
  ```tsx title="Joins appointments on the week they are booked with doctor availability."
  appointments | join(doctors, week(appointments.booked_on) == week(doctors.available_on)) 
  ```
  

### Inputs



### Output


Truncated date to the week part.

### Learn more

[Learn more](/as-code/reference/time-intelligence-functions#week)



## hour

### Syntax


hour()

### Description


Truncates a datetime to the hour granularity.

### Tags


AQL Function, Time Intelligence Function

### Examples

 
  ```tsx title="Truncates created at datetime to hour."
  orders | mutate(hour_part = hour(orders.created_at)) 
  ```
  

 
  ```tsx title="Extract the hour part from sale time."
  sales | mutate(hour_of_sale = hour(sales.sale_time)) 
  ```
  

 
  ```tsx title="Groups logs by hour of timestamp."
  logs | group_by(hour(logs.timestamp)) | summarize(count = count(logs.id)) 
  ```
  

 
  ```tsx title="Filters events at noon."
  events | filter(hour(events.event_date) == 12) 
  ```
  

 
  ```tsx title="Joins appointments on the hour they are booked with doctor availability."
  appointments | join(doctors, hour(appointments.booked_on) == hour(doctors.available_on)) 
  ```
  

### Inputs



### Output


Truncated datetime to the hour part.

### Learn more

[Learn more](/as-code/reference/time-intelligence-functions#hour)



## minute

### Syntax


minute()

### Description


Truncates a datetime to the minute granularity.

### Tags


AQL Function, Time Intelligence Function

### Examples

 
  ```tsx title="Truncates created at datetime to minute."
  orders | mutate(minute_part = minute(orders.created_at)) 
  ```
  

 
  ```tsx title="Extract the minute part from sale time."
  sales | mutate(minute_of_sale = minute(sales.sale_time)) 
  ```
  

 
  ```tsx title="Groups logs by minute of timestamp."
  logs | group_by(minute(logs.timestamp)) | summarize(count = count(logs.id)) 
  ```
  

 
  ```tsx title="Filters events happening at minute 30."
  events | filter(minute(events.event_date) == 30) 
  ```
  

 
  ```tsx title="Joins appointments on the minute they are booked with doctor availability."
  appointments | join(doctors, minute(appointments.booked_on) == minute(doctors.available_on)) 
  ```
  

### Inputs



### Output


Truncated datetime to the minute part.

### Learn more

[Learn more](/as-code/reference/time-intelligence-functions#minute)



## coalesce

### Syntax


coalesce(expression1, [expression2, ...])

### Description


Returns the first non-null value in a list.

### Tags


AQL Function, Null/Zero Handling Function

### Examples

 
  ```tsx title="Returns the yearly payment if not NULL."
  payments | coalesce(payments.yearly_payment) 
  ```
  

 
  ```tsx title="Returns yearly payment if not NULL, else quarterly payment."
  payments | coalesce(payments.yearly_payment, payments.quarterly_payment) 
  ```
  

 
  ```tsx title="Returns first non-null value from yearly, quarterly or monthly payment."
  payments | coalesce(payments.yearly_payment, payments.quarterly_payment, payments.monthly_payment) 
  ```
  

 
  ```tsx title="Combines coalesce with a default zero, returns first non-null value, else zero."
  payments | coalesce(coalesce(payments.yearly_payment, payments.quarterly_payment), 0) 
  ```
  

### Inputs


 - expression1 (vary: required): The first expression to evaluate.
 - [expression2, ...] (vary: optional): Additional expressions to evaluate in order.

### Output


The first non-null value from the list of inputs.

### Learn more

[Learn more](https://docs.holistics.io/docs/expression/functions-that-handle-null-or-zero-value#coalesce)



## nullif

### Syntax


nullif(expression1, expression2)

### Description


Returns NULL if two expressions are equal, otherwise it returns the first expression.

### Tags


AQL Function, Null/Zero Handling Function

### Examples

 
  ```tsx title="If sales_target equals sales_current, returns NULL, else returns sales_target."
  sales | nullif(sales.sales_target, sales.sales_current) 
  ```
  

 
  ```tsx title="Returns NULL if sales_target is 10000, else returns sales_target."
  sales | nullif(sales.sales_target, 10000) 
  ```
  

 
  ```tsx title="Combines nullif to check equality between sales_target and sales_current and zero."
  sales | nullif(nullif(sales.sales_target, sales.sales_current), 0) 
  ```
  

### Inputs


 - expression1 (vary: required): The first expression to compare.
 - expression2 (vary: required): The second expression to compare.

### Output


Null if the expressions are equal, otherwise the first expression.

### Learn more

[Learn more](https://docs.holistics.io/docs/expression/functions-that-handle-null-or-zero-value#nullif)



## safe_divide

### Syntax


safe_divide(expression1, expression2)

### Description


Equivalent to the division operator (X / Y), but returns NULL if the divisor is 0.

### Tags


AQL Function, Null/Zero Handling Function

### Examples

 
  ```tsx title="Divides total_sales by count_orders, returns NULL if count_orders is 0."
  orders | safe_divide(orders.total_sales, orders.count_orders) 
  ```
  

 
  ```tsx title="Safely divides total_sales by the net of count_orders minus returns."
  orders | safe_divide(orders.total_sales, orders.count_orders - orders.returns) 
  ```
  

 
  ```tsx title="Combines safe_divide to ensure safe division for nested operations."
  orders | safe_divide(orders.total_sales, safe_divide(orders.count_orders, 2)) 
  ```
  

### Inputs


 - expression1 (vary: required): The dividend in the division.
 - expression2 (vary: required): The divisor in the division. If zero, returns NULL.

### Output


Result of division or NULL if divisor is zero.

### Learn more

[Learn more](https://docs.holistics.io/docs/expression/functions-that-handle-null-or-zero-value#safe_divide)



## abs

### Syntax


abs(number)

### Description


Returns the absolute value of a number.

### Tags


AQL Function, Mathematical Function

### Examples

 
  ```tsx title="Converts all values to their absolute equivalents."
  model_a.value | abs() 
  ```
  

 
  ```tsx title="5.7"
  (-5.7) | abs() 
  ```
  

 
  ```tsx title="Absolute values combined from two models."
  model_a.value | abs() | model_b.value | abs() 
  ```
  

### Inputs


 - number (Number: required): The number to find the absolute value of.

### Output


Absolute value of the input number.

### Learn more

[Learn more](/as-code/reference/abs)



## sqrt

### Syntax


sqrt(number)

### Description


Returns the square root of a number.

### Tags


AQL Function, Mathematical Function

### Examples

 
  ```tsx title="Square root of the column values."
  model_a.value | sqrt() 
  ```
  

 
  ```tsx title="4"
  16 | sqrt() 
  ```
  

 
  ```tsx title="Square root of absolute values."
  model_a.value | abs() | sqrt() 
  ```
  

### Inputs


 - number (Number: required): The number to find the square root of.

### Output


Square root of the input number.

### Learn more

[Learn more](/as-code/reference/sqrt)



## ceil

### Syntax


ceil(number)

### Description


Rounds a number up to the nearest integer.

### Tags


AQL Function, Mathematical Function

### Examples

 
  ```tsx title="Ceiled values of the column."
  model_a.value | ceil() 
  ```
  

 
  ```tsx title="3"
  2.3 | ceil() 
  ```
  

 
  ```tsx title="Ceiling values of floored numbers."
  model_a.value | floor() | ceil() 
  ```
  

### Inputs


 - number (Number: required): The number to round up.

### Output


Ceiling of the input number.

### Learn more

[Learn more](/as-code/reference/ceil)



## floor

### Syntax


floor(number)

### Description


Rounds a number down to the nearest integer.

### Tags


AQL Function, Mathematical Function

### Examples

 
  ```tsx title="Floored values of the column."
  model_a.value | floor() 
  ```
  

 
  ```tsx title="5"
  5.9 | floor() 
  ```
  

 
  ```tsx title="Floors the sum values."
  (model_b.value + 2.75) | floor() 
  ```
  

### Inputs


 - number (Number: required): The number to round down.

### Output


Floor of the input number.

### Learn more

[Learn more](/as-code/reference/floor)



## round

### Syntax


round(number, [precision])

### Description


Rounds a number to a specified number of decimal places.

### Tags


AQL Function, Mathematical Function

### Examples

 
  ```tsx title="Rounds to the nearest integer."
  model_a.value | round() 
  ```
  

 
  ```tsx title="3"
  3.14159 | round() 
  ```
  

 
  ```tsx title="3.14"
  3.14159 | round(2) 
  ```
  

 
  ```tsx title="Rounds the sum to 2 decimal places."
  (model_a.value + 0.555) | round(2) 
  ```
  

### Inputs


 - number (Number: required): The number to round.
 - precision (Number: optional): The number of decimal places.

### Output


Rounded number.

### Learn more

[Learn more](/as-code/reference/round)



## trunc

### Syntax


trunc(number, [precision])

### Description


Truncates a number to a set number of decimal places.

### Tags


AQL Function, Mathematical Function

### Examples

 
  ```tsx title="Truncates to an integer."
  model_a.value | trunc() 
  ```
  

 
  ```tsx title="5"
  5.6789 | trunc() 
  ```
  

 
  ```tsx title="5.67"
  5.6789 | trunc(2) 
  ```
  

 
  ```tsx title="Truncates the difference."
  (model_a.value - 0.234) | trunc() 
  ```
  

### Inputs


 - number (Number: required): The number to truncate.
 - precision (Number: optional): The precision to truncate to.

### Output


Truncated number.

### Learn more

[Learn more](/as-code/reference/trunc)



## exp

### Syntax


exp(number)

### Description


Returns e raised to the power of a number.

### Tags


AQL Function, Mathematical Function

### Examples

 
  ```tsx title="Exponential values of the column."
  model_a.value | exp() 
  ```
  

 
  ```tsx title="2.718281828"
  1 | exp() 
  ```
  

 
  ```tsx title="Applies exp to the differences."
  (model_b.value - 1) | exp() 
  ```
  

### Inputs


 - number (Number: required): The exponent to raise e to.

### Output


Exponential of the input number.

### Learn more

[Learn more](/as-code/reference/exp)



## ln

### Syntax


ln(number)

### Description


Returns the natural logarithm (base e) of a number.

### Tags


AQL Function, Mathematical Function

### Examples

 
  ```tsx title="Natural logarithm values of the column."
  model_a.value | ln() 
  ```
  

 
  ```tsx title="1"
  e() | ln() 
  ```
  

 
  ```tsx title="Natural log of scaled values."
  (model_b.value * 10) | ln() 
  ```
  

### Inputs


 - number (Number: required): The number to find the natural log of.

### Output


Natural logarithm of the number.

### Learn more

[Learn more](/as-code/reference/ln)



## log10

### Syntax


log10(number)

### Description


Returns the base 10 logarithm of a number.

### Tags


AQL Function, Mathematical Function

### Examples

 
  ```tsx title="Base 10 logarithm values."
  model_a.value | log10() 
  ```
  

 
  ```tsx title="2"
  100 | log10() 
  ```
  

 
  ```tsx title="Logarithm of incremented values."
  (model_b.value + 50) | log10() 
  ```
  

### Inputs


 - number (Number: required): The number to find the log base 10 of.

### Output


Base 10 logarithm of the number.

### Learn more

[Learn more](/as-code/reference/log10)



## log2

### Syntax


log2(number)

### Description


Returns the base 2 logarithm of a number.

### Tags


AQL Function, Mathematical Function

### Examples

 
  ```tsx title="Base 2 logarithm values."
  model_a.value | log2() 
  ```
  

 
  ```tsx title="8"
  256 | log2() 
  ```
  

 
  ```tsx title="Logarithm of multiplied values."
  (model_b.value * 4) | log2() 
  ```
  

### Inputs


 - number (Number: required): The number to find the log base 2 of.

### Output


Base 2 logarithm of the number.

### Learn more

[Learn more](/as-code/reference/log2)



## pow

### Syntax


pow(base, [exponent])

### Description


Raises a base number to the power of an exponent.

### Tags


AQL Function, Mathematical Function

### Examples

 
  ```tsx title="9"
  3 | pow(2) 
  ```
  

 
  ```tsx title="Cubic values of the base."
  model_a.base | pow(3) 
  ```
  

 
  ```tsx title="Squares the incremented value."
  (model_b.value + 1) | pow(2) 
  ```
  

### Inputs


 - base (Number: required): The base number.
 - exponent (Number: optional): The exponent to raise the base to.

### Output


Result of base raised to the exponent.

### Learn more

[Learn more](/as-code/reference/pow)



## mod

### Syntax


mod(dividend, divisor)

### Description


Calculates the remainder after division of one number by another.

### Tags


AQL Function, Mathematical Function

### Examples

 
  ```tsx title="1"
  10 | mod(3) 
  ```
  

 
  ```tsx title="Modulus of the values by 5."
  model_a.value | mod(5) 
  ```
  

 
  ```tsx title="Remainder of incremented values."
  (model_b.value + 7) | mod(2) 
  ```
  

### Inputs


 - dividend (Number: required): The number to be divided.
 - divisor (Number: required): The number to divide by.

### Output


Remainder after division.

### Learn more

[Learn more](/as-code/reference/mod)



## div

### Syntax


div(dividend, divisor)

### Description


Performs integer division of two numbers.

### Tags


AQL Function, Mathematical Function

### Examples

 
  ```tsx title="3"
  10 | div(3) 
  ```
  

 
  ```tsx title="Integer division by 5."
  model_a.value | div(5) 
  ```
  

 
  ```tsx title="Integer division of incremented values."
  (model_b.value + 14) | div(3) 
  ```
  

### Inputs


 - dividend (Number: required): The number to be divided.
 - divisor (Number: required): The number to divide by.

### Output


Result of the integer division.

### Learn more

[Learn more](/as-code/reference/div)



## sign

### Syntax


sign(number)

### Description


Returns the sign of a number: 1 if positive, -1 if negative, 0 if zero.

### Tags


AQL Function, Mathematical Function

### Examples

 
  ```tsx title="Signs of the values in the column."
  model_a.value | sign() 
  ```
  

 
  ```tsx title="-1"
  (-5) | sign() 
  ```
  

 
  ```tsx title="Signs after subtraction."
  (model_b.value - 10) | sign() 
  ```
  

### Inputs


 - number (Number: required): The number to find the sign of.

### Output


Sign of the input number.

### Learn more

[Learn more](/as-code/reference/sign)



## radians

### Syntax


radians(degrees)

### Description


Converts degrees to radians.

### Tags


AQL Function, Mathematical Function

### Examples

 
  ```tsx title="3.141592653589793"
  180 | radians() 
  ```
  

 
  ```tsx title="Converts degrees to radians."
  model_a.angle | radians() 
  ```
  

 
  ```tsx title="Conversion of halved angles."
  (model_b.degrees / 2) | radians() 
  ```
  

### Inputs


 - degrees (Number: required): The angle in degrees to convert.

### Output


Angle in radians.

### Learn more

[Learn more](/as-code/reference/radians)



## degrees

### Syntax


degrees(radians)

### Description


Converts radians to degrees.

### Tags


AQL Function, Mathematical Function

### Examples

 
  ```tsx title="180"
  pi() | degrees() 
  ```
  

 
  ```tsx title="Converts radians to degrees."
  model_a.radian | degrees() 
  ```
  

 
  ```tsx title="Conversion of doubled radian values."
  (model_b.radians * 2) | degrees() 
  ```
  

### Inputs


 - radians (Number: required): The angle in radians to convert.

### Output


Angle in degrees.

### Learn more

[Learn more](/as-code/reference/degrees)



## pi

### Syntax


pi()

### Description


Returns the value of the constant π.

### Tags


AQL Function, Mathematical Function

### Examples

 
  ```tsx title="3.141592653589793"
  pi() 
  ```
  

 
  ```tsx title="Exponentiation using π."
  2 | pow(pi()) 
  ```
  

 
  ```tsx title="Multiplies radius by π for computation."
  model_a.radius | mul(pi()) 
  ```
  

### Inputs



### Output


Value of π.

### Learn more

[Learn more](/as-code/reference/pi)



## acos

### Syntax


acos(number)

### Description


Returns the arccosine of a number.

### Tags


AQL Function, Mathematical Function

### Examples

 
  ```tsx title="Inverse cosine values."
  model_a.cos_value | acos() 
  ```
  

 
  ```tsx title="3.141592653589793"
  cos(pi()) | acos() 
  ```
  

 
  ```tsx title="Arccos of scaled values."
  (model_b.value / 10) | acos() 
  ```
  

### Inputs


 - number (Number: required): The cosine value to find the arccosine of.

### Output


Arccosine of the number.

### Learn more

[Learn more](/as-code/reference/acos)



## asin

### Syntax


asin(number)

### Description


Returns the arcsine of a number.

### Tags


AQL Function, Mathematical Function

### Examples

 
  ```tsx title="Inverse sine values."
  model_a.sin_value | asin() 
  ```
  

 
  ```tsx title="1.5707963267948966"
  sin(pi() / 2) | asin() 
  ```
  

 
  ```tsx title="Arcsine of -0.5"
  (-0.5) | asin() 
  ```
  

### Inputs


 - number (Number: required): The sine value to find the arcsine of.

### Output


Arcsine of the number.

### Learn more

[Learn more](/as-code/reference/asin)



## atan

### Syntax


atan(number)

### Description


Returns the arctangent of a number.

### Tags


AQL Function, Mathematical Function

### Examples

 
  ```tsx title="Inverse tangent values."
  model_a.tan_value | atan() 
  ```
  

 
  ```tsx title="0.7853981633974483"
  tan(pi() / 4) | atan() 
  ```
  

 
  ```tsx title="Arctangent of 1.5"
  (1.5) | atan() 
  ```
  

### Inputs


 - number (Number: required): The tangent value to find the arctangent of.

### Output


Arctangent of the number.

### Learn more

[Learn more](/as-code/reference/atan)



## atan2

### Syntax


atan2(y, x)

### Description


Returns the 2-argument arctangent of the point (y, x).

### Tags


AQL Function, Mathematical Function

### Examples

 
  ```tsx title="Two-argument arctangent of point (y, x)."
  model_a.y_value | conv(model_a.x_value) | atan2() 
  ```
  

 
  ```tsx title="0.6366197723675814"
  atan2(2, pi()) 
  ```
  

 
  ```tsx title="3.141592653589793"
  atan2(0, -1) 
  ```
  

### Inputs


 - y (Number: required): The y-coordinate of the point.
 - x (Number: required): The x-coordinate of the point.

### Output


2-argument arctangent of the point.

### Learn more

[Learn more](/as-code/reference/atan2)



## sin

### Syntax


sin(number)

### Description


Returns the sine of a number.

### Tags


AQL Function, Mathematical Function

### Examples

 
  ```tsx title="Sine of angle in radians."
  model_a.angle | radians() | sin() 
  ```
  

 
  ```tsx title="1"
  pi() / 2 | sin() 
  ```
  

 
  ```tsx title="Sine of quarter value."
  (model_b.value / 4) | sin() 
  ```
  

### Inputs


 - number (Number: required): The angle in radians to find the sine of.

### Output


Sine of the input angle.

### Learn more

[Learn more](/as-code/reference/sin)



## tan

### Syntax


tan(number)

### Description


Returns the tangent of a number.

### Tags


AQL Function, Mathematical Function

### Examples

 
  ```tsx title="Tangent of angle in radians."
  model_a.angle | radians() | tan() 
  ```
  

 
  ```tsx title="1"
  pi() / 4 | tan() 
  ```
  

 
  ```tsx title="Tangent of eighth value."
  (model_b.value / 8) | tan() 
  ```
  

### Inputs


 - number (Number: required): The angle in radians to find the tangent of.

### Output


Tangent of the input angle.

### Learn more

[Learn more](/as-code/reference/tan)



## cot

### Syntax


cot(number)

### Description


Returns the cotangent of a number.

### Tags


AQL Function, Mathematical Function

### Examples

 
  ```tsx title="Cotangent of angle in radians."
  model_a.angle | radians() | cot() 
  ```
  

 
  ```tsx title="1"
  pi() / 4 | cot() 
  ```
  

 
  ```tsx title="Cotangent of sixth value."
  (model_b.value / 6) | cot() 
  ```
  

### Inputs


 - number (Number: required): The angle in radians to find the cotangent of.

### Output


Cotangent of the input angle.

### Learn more

[Learn more](/as-code/reference/cot)



## cast

### Syntax


cast(value, type)

### Description


Converts a value to a specified data type.

### Tags


AQL Function, Miscellaneous Function

### Examples

 
  ```tsx title="Converts order_date to a date format."
  orders | cast(orders.order_date, 'date') 
  ```
  

 
  ```tsx title="Converts order_amount to a number format."
  orders | cast(orders.order_amount, 'number') 
  ```
  

 
  ```tsx title="Converts order_amount to text and then back to number."
  orders | cast(cast(orders.order_amount, 'text'), 'number') 
  ```
  

### Inputs


 - value (vary: required): The value to be casted.
 - type (string: required): The target data type. Supported types include 'date', 'datetime', 'number', 'text', 'truefalse', 'int', or 'integer'.

### Output


The value casted to the specified type.

### Learn more

[Learn more](https://docs.holistics.io/docs/expression/miscellaneous-functions#cast)



## concat

### Syntax


concat(value1, [value2, ...])

### Description


Concatenates multiple strings into a single string.

### Tags


AQL Function, Miscellaneous Function

### Examples

 
  ```tsx title="Concatenates first_name and last_name into a single string."
  users | concat(users.first_name, users.last_name) 
  ```
  

 
  ```tsx title="Concatenates first_name and last_name with a space in between."
  users | concat(users.first_name, ' ', users.last_name) 
  ```
  

 
  ```tsx title="Creates a detailed string describing the order."
  orders | concat('Order: ', orders.order_id, ' Amount: ', orders.amount) 
  ```
  

 
  ```tsx title="Combines order_id and status into a single string."
  orders | concat(cast(orders.order_id, 'text'), ' - ', orders.order_status) 
  ```
  

### Inputs


 - value1 (string: required): The first string value to concatenate.
 - [value2, ...] (string: optional): Additional string values to concatenate.

### Output


The concatenated string.

### Learn more

[Learn more](https://docs.holistics.io/docs/expression/miscellaneous-functions#concat)



## is_at_level

### Syntax


is_at_level(dimension)

### Description


Returns true if the LoD context contains the specified dimension.

### Tags


AQL Function, Miscellaneous Function

### Examples

 
  ```tsx title="Returns true if the dimension level is city."
  regions | is_at_level(regions.city) 
  ```
  

 
  ```tsx title="Returns true if the dimension level is country."
  regions | is_at_level(regions.country) 
  ```
  

 
  ```tsx title="Returns 1 if users.email is active, otherwise 0."
  users | select(case(when: is_at_level(users.email), then: 1, else: 0)) 
  ```
  

### Inputs


 - dimension (dimension: required): The dimension to check in the LoD context.

### Output


True if the specified dimension is active, false otherwise.

### Learn more

[Learn more](https://docs.holistics.io/docs/expression/miscellaneous-functions#is_at_level)



