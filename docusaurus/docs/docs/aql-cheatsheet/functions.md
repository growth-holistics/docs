---
title: 'AQL Cheatsheet'
description: "This guide contains AQL cheatsheet for quick reference"
---


## select()

### Syntax

```tsx type="Original"
select(table, field1, [field2, ...])
```

```tsx type="Pipe"
table | select(field1, [field2, ...])
```

### Description

Returns a table containing only the specified fields. The `select` function serves two main purposes: extracting specific columns from a table and creating calculated fields for use with other table functions (such as `sum`, `filter`, etc.). When defining a new calculated field, you must assign a name using the syntax `field_name: expression`.

### Tags


AQL Function, Table Function

### Examples

```tsx title="Select user ID and email from the users model"
users | select(users.id, users.email)
```

```tsx title="Define a new column for the table"
users | select(full_name: concat(users.first_name, " ", users.last_name))
```


```tsx title="Total Orders Value"
order_items | select(value: order_items.quantity * products.price) | sum(value)
```

### Inputs

 - table (Table: required): The source table to select fields from.
 - field1 (Any: required): The first field to select from the table.
 - [field2, ...] (Any: optional, repeatable): Additional fields to select from the table.

### Output


- Table: A new table containing only the specified fields.

### Learn more

[comment]: # [Learn more](/as-code/reference/select)



## group()

### Syntax

```tsx type="Original"
group(table, dimension1, [dimension1, ...])
```


```tsx type="Pipe"
table | group(dimension1, [dimension1, ...])
```


### Description

Returns a table grouped by one or more specified dimensions. The `group` function aggregates data by the specified dimensions and creates a grouped table as input for Nested Aggregation. It must be followed by either `select` or `filter`. Note: For most Nested Aggregation cases we actually recommend using `unique(dimension) | select(aggregation)` as it's shorter and easier to use.

### Tags

AQL Function, Table Function

### Examples

```tsx title="Group users by country and count the number of users per country"
users | group(users.country) | select(users.country, user_count: count(users.id))
```

```tsx title="Find all countries that have more than 1000 users"
users | group(users.country) | filter(count(users.id) > 1000)
```

```tsx title="Average of (total order value by user ID)"
users | group(users.id) | select(users.id, total_order_value) | average(total_order_value)
```

### Inputs

 - table (Table: required): The input table to group.
 - dimension1 (Dimension: required): The first dimension to group by.
 - [dimension2, ...] (Dimension: optional, repeatable): Additional dimensions to group by.

### Output
- Table: A table grouped by the specified dimensions.

### Learn more

[comment]: # [Learn more](/as-code/reference/group)

## filter()

### Syntax

```tsx type="Original"
filter(table, condition1, [condition2, ...])
```


```tsx type="Pipe"
table | filter(condition1, [condition2, ...])
```

### Description

Returns a table containing only the rows that satisfy one or more specified conditions. The `filter` function narrows down a table based on specific criteria by applying conditions locally to each row of the input table. It can be used before further transformations or aggregations.

**Difference vs where**: `filter` evaluates conditions for each row locally after data is retrieved. In contrast, `where` pushes conditions down to the target model **before any calculation happens**, similar to a Dashboard Filter.

### Tags

AQL Function, Table Function

### Examples

```tsx title="Filter users from Canada"
users | filter(users.country == 'Canada')
```

```tsx title="Filter users that buy with in 3 days of activation"
users | filter(date_diff('day', users.created_at, users.first_buy_at) <= 3)
```

```tsx title="Filter users with premium orders"
users | group(users.id) | filter(sum(orders.value) > 1000)
```

### Inputs

 - table (Table: required): The input table expression to filter.
 - condition1 (Truefalse: required): The first condition to apply in the filter.
 - [condition2, ...] (Truefalse: optional, repeatable): Additional filter conditions.

### Output

- Table: A table containing only rows that meet the specified conditions.

### Learn more

[comment]: # [Learn more](/as-code/reference/filter)

## unique()

### Syntax

```tsx type="Original"
unique(dimension, [dimension2, ...])
```

### Description

Returns a table with all unique combinations of the specified dimensions. The `unique` function identifies distinct values in one or more fields and creates a table suitable for grouping in Nested Aggregation. It is recommended over `group` for most Nested Aggregation use cases.

### Tags

AQL Function, Table Function

### Examples

```tsx title="Get unique countries from the users dataset"
unique(customer_data.country)
```

```tsx title="Average of (total order value by user ID)"
unique(users.id) | select(total_order_value) | average()
```

### Inputs
 - dimension (Dimension: required): The dimension to get unique values from.
 - [dimension2, ...] (Dimension: optional, repeatable): Additional dimensions to get unique values from.

### Output

- Table: A table containing unique combinations of the specified dimensions.

### Learn more

[comment]: # [Learn more](/as-code/reference/unique)

## top()

### Syntax

  ```tsx type="Original"
top(n, dimension, by: metric, [logic])
```

### Description

Returns the top N values of a specified dimension based on a metric. The `top` function sorts rows in descending order by the specified metric. By default, it uses 'skip' ranking logic (similar to the `rank` function), but can use 'dense' ranking logic when specified with `logic: 'dense'`.

### Tags

AQL Function, Table Function

### Examples

```tsx title="Get top 5 users based on order count"
top(5, users.name, by: count(orders.id))
```

```tsx title="Top 5 users using dense ranking"
top(5, users.name, by: count(orders.id), logic: 'dense')
```

```tsx title="Average age of top 5 users by order count"
top(5, users.name, by: count(orders.id)) | select(average(users.age))
```

### Inputs

- n (Number: required): The number of top values to return.
- dimension (Dimension: required): The dimension used to determine the top values.
- by (Any: required): The metric to rank by.
- logic (Text: optional): The ranking logic ('skip' or 'dense'). Default is 'skip'.

### Output

- Table: A new table with one row for each top value of the specified dimension.

### Learn more

[comment]: # [Learn more](/as-code/reference/top)

## bottom()

### Syntax

  ```tsx type="Original"
bottom(n, dimension, by: metric, [logic])
```

### Description

Returns the bottom N values of a specified dimension based on a metric. The `bottom` function sorts rows in ascending order by the specified metric. By default, it uses 'skip' ranking logic (similar to the `rank` function), but can use 'dense' ranking logic when specified with `logic: 'dense'`.

### Tags

AQL Function, Table Function

### Examples

```tsx title="Get bottom 5 users based on order count"
bottom(5, users.name, by: count(orders.id))
```

```tsx title="bottom 5 users using dense ranking"
bottom(5, users.name, by: count(orders.id), logic: 'dense')
```

```tsx title="Average age of bottom 5 users by order count"
bottom(5, users.name, by: count(orders.id)) | select(average(users.age))
```

### Inputs

- n (Number: required): The number of top values to return.
- dimension (Dimension: required): The dimension used to determine the bottom values.
- by (Any: required): The metric to rank by.
- logic (Text: optional): The ranking logic ('skip' or 'dense'). Default is 'skip'.

### Output

- Table: A new table with one row for each bottom value of the specified dimension.

### Learn more

[comment]: # [Learn more](/as-code/reference/bottom)

## where()

### Syntax

```tsx type="Original"
where(metric, condition, [condition, ...])
```

```tsx type="Pipe"
metric | where(condition, [condition, ...])
```

### Description

Calculates a metric with specified conditions applied. The `where` function allow applying conditions to a metric without needing to manually modifying its original definition and filters data at the source before any calculations occur. It works similar to Dashboard Filters.

**Difference vs filter**: `where` pushes conditions down to the target model before calculations begin. In contrast, `filter` evaluates conditions locally after retrieving the data. Due to this key difference, condition in `where` can only target pre-defined dimension in modeling, and only support some form of conditions. For more information, please check the full documentation.

### Tags

AQL Function, Metric Function, Condition

### Examples

```tsx title="Calculate total order value for completed orders"
total_order_value | where(orders.status == 'completed')
```

```tsx title="Total value of top 5 buyers by volumn"
total_order_value | where(users.id in top(5, users.id, by: count(orders.id)))
```

```tsx title="Revenue generated in the last 30 days"
sum(orders.value) | where(orders.created_at matches @(last 30 days))
```

### Inputs

 - metric (Any: required): The original metric to which the condition will be applied.
 - condition (Condition: required): The condition to restrict the metric calculation.
 - [condition2, ...] (Condition: optional, repeatable): Additional conditions to apply.

### Output

- Any: The original metric calculated with the specified conditions applied.

### Learn more

[Learn more](/as-code/reference/where)

## with_relationships()

### Syntax

```tsx type="Original"
with_relationships(metric, relationship, [relationship2, ...])
```

```tsx type="Pipe"
metric | with_relationships(relationship1, [relationship2, ...])
```


### Description

Calculates a metric using specific relationships that are not active by default. The `with_relationships` function activates inactive model relationships for a specific metric calculation. It is commonly used with role-playing dimensions or fact constellation schemas and enables metrics that require specific join paths.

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
 - metric (Any: required): The original metric to which the specified relationship(s) will be applied.
 - relationship (Relationship: required): The first relationship to apply to the metric calculation.
 - [relationship2, ...] (Relationship: optional, repeatable): Additional relationships to apply.

### Output

- Any: The original metric calculated using the specified relationships.

### Learn more

[Learn more](/as-code/reference/with-relationships)


## exclude_grains() / of_all()

### Syntax

  ```tsx type="Original"
exclude_grains(metric, [model, dimension, ...], keep_filters: false)
  ```

  ```tsx type="Pipe"
metric | exclude_grains([model, dimension, ...], keep_filters: false)
  ```

### Description

Returns a metric evaluated without certain dimensions or grains. The `exclude_grains` function removes specified dimensions from the calculation context. It is commonly used for calculating percent of total and enables comparisons between metrics at different Levels of Detail (LoD). The function has an alias `of_all()` that provides identical functionality.

### Tags

AQL Function, Metric Function, Level of Detail

### Examples

```tsx title="Percent of total across all countries (i.e ignoring country dimension)"
order_value / (order_value | exclude_grains(order_items.country))
```

```tsx title="Counts orders excluding category dimension"
count(orders.id) | of_all(orders.category) // of_all is an alias for exclude_grains
```

```tsx title="Delta of Order Value vs the average across all country"
order_value - (avg(unique(order_items.country) | select(order_value)) | of_all(order_items.country))
```

### Inputs
- metric (Any: required): The metric to exclude dimensions from.
- model (Model: optional, repeatable): Model whose dimensions should be excluded.
- dimension (Dimension: optional, repeatable): Specific dimensions to exclude.
- keep_filters (Truefalse: optional): Whether to keep filters applied on excluded dimensions. Default is false.

### Output
- Any: The original metric calculated without the specified dimensions.

### Learn more

[Learn more](https://www.holistics.io/docs/as-code/reference/exclude)

## keep_grains()

### Syntax

  ```tsx type="Original"
keep_grains(metric, [model, dimension, ...])
  ```

  ```tsx type="Pipe"
metric | keep_grains([model, dimension, ...])
  ```

### Description

Calculates a metric only against the specified dimensions or grains, ignoring all other dimensions. The `keep_grains` function ensures that calculations maintain a consistent level of detail, prevents additional query fields from affecting the metric, and works only with dimensions already present in the context. Note that it will not add the grains to the Level of Detail context if they aren't present before calling `keep_grains`.

### Tags

AQL Function, Metric Function, Level of Detail

### Examples

  ```tsx title="Total spent grouped keep grains from users"
// This keeps the grain of the entire user model during the metric calculation
sum(order_items.order_value) | keep_grains(users)
  ```

  ```tsx title="Average Order Value calculation keep users.id grain"
average_order_value | keep_grains(users.id)
  ```

### Inputs
- metric (Any: required): The input metric to modify.
- model (Model: optional, repeatable): Model whose dimensions should be kept.
- dimension (Dimension: optional, repeatable): Specific dimensions to keep.

### Output
- Any: The original metric calculated using only the specified dimensions.

### Learn more

[Learn more](/as-code/reference/keep)


## dimensionalize()

### Syntax

```tsx type="Original"
dimensionalize(metric, [dimension...])
```

```tsx type="Pipe"
metric | dimensionalize([dimension, ...])
```

### Description

Calculates a metric at a specific Level of Detail (LoD), regardless of the outer query context. The `dimensionalize` function evaluates metrics at a fixed grain and turns the result into a dimension value. It is commonly used for cohort analysis and customer lifetime value calculations, and only works inside dimension definitions.

**Difference vs keep_grains**: Unlike `keep_grains` which retains specified grains in metric calculation, `dimensionalize` evaluates the calculation at specified grains **and converts it into a dimension value**. It only works inside dimension definitions.

### Tags

AQL Function, Metric Function, Level of Detail

### Examples

```tsx title="Customer Lifetime Value as a dimension"
sum(orders.amount) | dimensionalize(users.id)
```

```tsx title="Customer cohort as a dimension"
min(users.created_at | month()) | dimensionalize(users.id)
```

### Inputs
 - metric (Any: required): The metric to evaluate at a fixed grain.
 - dimension (Dimension: required, repeatable): The dimension(s) to use as the Level of Detail.

### Output

- Any: The metric value at the specified granularity **as a dimension value**.

### Learn more

[Learn more](/as-code/reference/dimensionalize)
