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

[comment]: # [Learn more](/as-code/reference/select)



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

[comment]: # [Learn more](/as-code/reference/group)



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

[comment]: # [Learn more](/as-code/reference/filter)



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

[comment]: # [Learn more](/as-code/reference/unique)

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

[comment]: # [Learn more](/as-code/reference/unique)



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

