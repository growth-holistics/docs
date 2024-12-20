---
title: "Holistics Expression"
description: "Learn how to define data, perform transformations, and make calculations with Holistics Expressions. Simplify SQL dialects and focus on your data logic"
slug: '/docs/expression'
sidebar_label: "Introduction"
---

:::danger Legacy Feature
Starting from **April 19, 2024**, Business Calculation and Holistics Expression are no longer supported for new user signups, and are only be available for legacy use cases. 

Holistics Expression is now replaced by [AQL Expression](/as-code/aql/getting-started) with enhanced functionality.
:::


## Definition

Holistics Expression is our propriety language that allows you to define data, perform transformations, and make calculations, etc. in a database-agnostic way. Essentially, it eliminates the nuances between different SQL dialects, allowing you to concentrate on your data logic.

## Why Holistics Expression is necessary

Firstly, in comparison to SQL, Holistics Expression serves more complex business use cases. For example, you can:

- Create a period-over-period growth percentage
- Analyze cumulative sum from the selected range
- Create custom fields combining data from multiple models instead of just the current model
- Apply Column Level Permission easily
- And so much more

Next, if you are working with multiple databases with different SQL dialects, Holistics Expression will help you to create dimension/measure flexibly with unified syntax that functions properly with all of your databases (and of course, with our system as well).

## Where to use Holistics Expression

Holistics Expression aims to support both Data Analysts and Explorers to efficiently create calculations thus fulfilling their analytics needs. However, while Analysts work primarily in the modeling layer and prepare reusable measures/calculations, Explorers, on the other hand, view prepared reports and only explore or create calculations on-demand, so that Holistics has introduced two places where Holistics Expression can be created and used.

### Business Calculation

[Business Calculations](/docs/business-calculation.md) can be created when exploring Dataset or Reports and Explorers are its target users. You can imagine it's like calculating 2 or multiple fields in an Excel Sheet. Its formula can be adjusted easily right in Dataset Exploration View.


### Model Field Expression

In contrast, **Model Field Expression** can only be created in a specific model and used when exploring the related model in Dataset. The formula of Model Field Expression cannot be modified in Dataset Exploration View.


## How Holistics Expression works

Holistics Expression provides a unified syntax against different SQL dialects for defining any measure (metric) on top of a set of models inside a dataset. For a simple measure which only involves a single model, a measure expression work just like an aggregate function in SQL. Behind the scene, when you use a measure in a dataset, it's translated to a simple SQL expression and put into the final query.

With more complicated measures that involve more models, since we know what you are computing, which models and relationships are involved, we can dynamically prepare these dependencies in different parts of the final query with respect to correctness and performance.

## Supported Functions
The functions can be divided into a few basic categories:

- **Aggregator Functions:** take values from multiple rows to perform a calculation
- **Logical Functions:** return value based on some logical conditions
- **Dealing with Nulls and Zeros functions**
- **Time Intelligence Functions:** Date- and time-related functions
- **(Not Available) Filter Functions:** filter expressions that are applied to a measure calculation

### [Aggregator Functions](docs/expression/aggregator-functions.md)
| Functions | Syntax | Purpose |
| --- | --- | --- |
| [count](aggregator-functions.md#count) | count(field) | Counts the total number of items in a group, not including NULL values |
| [count_distinct](aggregator-functions.md#countdistinct) | count_distinct(field) | Counts the total number of distinct items in a group, not including NULL values. |
| [average](aggregator-functions.md#average) | average(field) | Averages the values of items in a group, not including NULL values. |
| [min](aggregator-functions.md#min) | min(field) | Computes the item in the group with the smallest numeric value. |
| [max](/docs/expression/aggregator-functions.md#max) | max(field) | Computes the item in the group with the largest numeric value. |
| [sum](/docs/expression/aggregator-functions.md#sum) | sum(field) | Sums the total number of items in a group, not including NULL values. |
| [median](/docs/expression/aggregator-functions.md#median) | median(field) | Computes the median of an expression, which is the value that the values in the expression are below 50% of the time. |
| [stdev](/docs/expression/aggregator-functions.md#stdev) | stdev(field) | Returns the standard deviation (sample) of the column created by expression unless expression defines a column of lists, in which case returns the standard deviation (sample) of each list. |
| [stdevp](/docs/expression/aggregator-functions.md#stdevp) | stdevp(field) | Returns the standard deviation (population) of the column created by expression unless expression defines a column of lists, in which case returns the standard deviation (population) of each list. |
| [var](/docs/expression/aggregator-functions.md#var) | var(field) | Returns the variance (sample) of the column created by expression unless expression defines a column of lists, in which case returns the variance (sample) of each list. |
| [varp](/docs/expression/aggregator-functions.md#varp) | varp(field) | Returns the variance (population) of the column created by expression unless expression defines a column of lists, in which case returns the variance (population) of each list. |
| [running total](/docs/running-total) |  | Shows how a metric has changed over time. This function can only be used in Dataset Exploration UI. |

### [Logical Functions](/docs/expression/logical-functions.md)
| Functions | Syntax | Purpose |
| --- | --- | --- |
| [case when](/docs/expression/logical-functions#case-when) | case(when: condition_expression, then: value_expression, else: value_expression) | goes through conditions and returns a value when the first condition is met (like an IF-THEN-ELSE statement). |
| [and](/docs/expression/logical-functions#and) | and(condition_expression, ...) | compares between two Booleans as expression and returns true when both expressions are true. |
| [or](/docs/expression/logical-functions#or) | or(condition_expression, ...) | compares two Booleans as expression and returns true when one of the expressions is true. |
| [not](/docs/expression/logical-functions#not) | not(field_expression) | takes a single Boolean as an argument and invert it. |
| [is](/docs/expression/logical-functions#is) | is(field_expression) | evaluates the given statement and return either True or False. |
| [in](/docs/expression/logical-functions#in) | in(field_expression, value_expression, value...) | takes a field expression and a list of values. Return true if that list of values contains the value of that field expression. |

### [Dealing with Nulls and Zeros functions](/docs/expression/functions-that-handle-null-or-zero-value.md)
| Functions | Syntax | Purpose |
| --- | --- | --- |
| [coalesce](/docs/expression/functions-that-handle-null-or-zero-value#coalesce) | coalesce(val1, val2, ...., val_n) | returns the first non-null value in a list |
| [nullif](/docs/expression/functions-that-handle-null-or-zero-value#nullif) | nullif(expr1, expr2) | returns NULL if two expressions are equal, otherwise it returns the first expression. |
| [safe_divide](/docs/expression/functions-that-handle-null-or-zero-value#safe_divide) | safe_divide(val1, val2) | Equivalent to the division operator (X / Y), but returns NULL if an error occurs, such as a division by zero error. |

### [Time Intelligence Functions](/docs/expression/time-intelligence-functions.md)
:::warning
Currently, Holistics only supports `epoch` function. Other functions are not available.
:::

| Functions | Syntax | Purpose |
| --- | --- | --- |
| [epoch](/docs/expression/time-intelligence-functions#epoch) | epoch(date); epoch(datetime) | Returns a Unix timestamp which is the number of seconds that have elapsed since ‘1970-01-01 00:00:00’ UTC |
| [date_trunc](/docs/expression/time-intelligence-functions#date_trunc) | date_trunc(datetime, time_col: 'year', 'quarter', 'month', 'week', 'day', 'hour', 'minute') | Truncate a TIMESTAMP on secific date part |
| [now](/docs/expression/time-intelligence-functions#now) | now() | Returns current timestamp |
| [day](/docs/expression/time-intelligence-functions#day) | day() | Extract the day from a given timestamp |
| [month](/docs/expression/time-intelligence-functions#month) | month() | Extract the month from a given timestamp |
| [year](/docs/expression/time-intelligence-functions#year) | year() | Extract the year from a given timestamp |
| [quarter](/docs/expression/time-intelligence-functions#quarter) | quarter() | Extract the quarter from a given timestamp |
| [week](/docs/expression/time-intelligence-functions#week) | week() | Extract the week from a given timestamp |
| [hour](/docs/expression/time-intelligence-functions#hour) | hour() | Extract the hour from a given timestamp |
| [minute](/docs/expression/time-intelligence-functions#nminute) | minute() | Extract the minute from a given timestamp |
| [week_day](/docs/expression/time-intelligence-functions#week_day) | week_day() | Return the day number of a specific date (within a week) |
| [week_num](/docs/expression/time-intelligence-functions#week_num) | week_num() | Return the week number of a specific date (within a year) |

Please refer to **Reference** section on the left for more information.
<!--
### Aggregators

Aggregators are functions that group values of multiple rows into a single summary value. They are equivalent to aggregation functions that SQL supports (SUM, COUNT, AVG, MAX, MIN,...).

Currently available functions:

<table>
<thead>
  <tr>
    <th>Expression</th>
    <th>Return Type</th>
    <th>Description</th>
    <th>Example</th>
  </tr>
</thead>
<tbody>
  <tr>
    <td>count(field)</td>
    <td>Whole Number</td>
    <td>Counts the total number of items in a group, not including NULL values.</td>
    <td>COUNT(orders.id)</td>
  </tr>
  <tr>
    <td>count_distinct(field)</td>
    <td>Whole Number</td>
    <td>Counts the total number of distinct items in a group, not including NULL values.</td>
    <td>COUNTD(orders.id)</td>
  </tr>
  <tr>
    <td>average(field)</td>
    <td>Vary</td>
    <td>Averages the values of items in a group, not including NULL values.</td>
    <td>AVG(orders.id)</td>
  </tr>
  <tr>
    <td>min(field)</td>
    <td>Vary</td>
    <td>Computes the item in the group with the smallest numeric value.</td>
    <td>MIN(order_item.quantity)</td>
  </tr>
  <tr>
    <td>max(field)</td>
    <td>Vary</td>
    <td>Computes the item in the group with the largest numeric value.</td>
    <td>MAX(order_item.quantity)</td>
  </tr>
  <tr>
    <td>sum(field)</td>
    <td>Number</td>
    <td>Sums the total number of items in a group, not including NULL values.</td>
    <td>SUM(order_item.quantity)</td>
  </tr>
  <tr>
    <td>median(field)</td>
    <td>Number</td>
    <td>Computes the median of an expression, which is the value that the values in the expression are below 50% of the time.</td>
    <td>MEDIAN(order_item.quantity)</td>
  </tr>
  <tr>
    <td>stdev(field)</td>
    <td>Number</td>
    <td>Returns the standard deviation (sample) of the column created by expression unless expression defines a column of lists, in which case returns the standard deviation (sample) of each list.</td>
    <td></td>
  </tr>
  <tr>
    <td>stdevp(field)</td>
    <td>Number</td>
    <td>Returns the standard deviation (population) of the column created by expression unless expression defines a column of lists, in which case returns the standard deviation (population) of each list.</td>
    <td></td>
  </tr>
  <tr>
    <td>var(field)</td>
    <td>Number</td>
    <td>Returns the variance (sample) of the column created by expression unless expression defines a column of lists, in which case returns the variance (sample) of each list.</td>
    <td></td>
  </tr>
  <tr>
    <td>varp(field)</td>
    <td>Number</td>
    <td>Returns the variance (population) of the column created by expression unless expression defines a column of lists, in which case returns the variance (population) of each list.</td>
    <td></td>
  </tr>
</tbody>
</table>

### Logical Function
Logical functions return value based on some logical conditions.

Currently available functions:
<table>
  <thead>
    <tr>
      <th>Expression</th>
      <th>Return type</th>
      <th>Description</th>
  </tr>
  </thead>
  <tbody>
    <tr>
      <td>case when</td>
      <td>vary</td>
      <td>The CASE statement goes through conditions and returns a value when the first condition is met (like an IF-THEN-ELSE statement).</td>
    </tr>
    <tr>
      <td>and()</td>
      <td>boolean</td>
      <td>Logical AND compares between two Booleans as expression and returns true when both expressions are true...</td>
    </tr>
    <tr>
      <td>or()</td>
      <td>boolean</td>
      <td>Logical OR compares two Booleans as expression and returns true when one of the expressions is true...</td>
    </tr>
    <tr>
      <td>not()</td>
      <td>boolean</td>
      <td>not takes a single Boolean as an argument and invert it.</td>
    </tr>
    <tr>
      <td>in()</td>
      <td>boolean</td>
      <td>in takes a field expression and a list of values. Return true if that list of values contains the value of that field expression.</td>
    </tr>
  </tbody>
</table>


#### case when
The CASE statement goes through conditions and returns a value when the first condition is met (like an IF-THEN-ELSE statement). So, once a condition is true, it will stop reading and return the result. If no conditions are true, it returns the value in the ELSE clause.

Syntax
```
case(when: condition_expression, then: value_expression, else: value_expression)
```

Example
```
case(
when: users.gender == 'm', then: 'male',
when: users.gender == 'f', then: 'female',
else: 'others'
)
```

SQL output
```
Case
  When users.gender = 'm' then 'male'
  When users.gender = 'f' then 'female'
  Else 'others'
End
```

Return
<table>
<thead>
  <tr>
    <th>gender</th>
    <th>case</th>
  </tr>
</thead>
<tbody>
  <tr>
    <td>m</td>
    <td>male</td>
  </tr>
  <tr>
    <td>f</td>
    <td>female</td>
  </tr>
  <tr>
    <td>m</td>
    <td>male</td>
  </tr>
</tbody>
</table>

-----
#### and()
Logical `AND` compares between two Booleans as expression and returns true when both expressions are true...

Syntax
```
and(condition_expression, ...)
```

Example
```
and(
    products.id >= 2,
    products.id <= 8
  )
```

SQL output
```
(
(products.id >= 2.0) AND (products.id <= 8.0)
)
```

Return
<table>
<thead>
  <tr>
    <th>id</th>
    <th>and</th>
  </tr>
</thead>
<tbody>
  <tr>
    <td>1</td>
    <td>false</td>
  </tr>
  <tr>
    <td>2</td>
    <td>true</td>
  </tr>
  <tr>
    <td>8</td>
    <td>true</td>
  </tr>
  <tr>
    <td>9</td>
    <td>false</td>
  </tr>
</tbody>
</table>

-----
#### or()
Logical OR compares two Booleans as expression and returns true when one of the expressions is true...

Syntax
```
or(condition_expression, ...)
```

Example
```
or(
    products.id <= 2,
    products.id >= 8
  )
```

SQL output
```
(
(products.id <= 2.0) OR (products.id >= 8.0)
)
```

Return
<table>
<thead>
  <tr>
    <th>id</th>
    <th>or</th>
  </tr>
</thead>
<tbody>
  <tr>
    <td>1</td>
    <td>true</td>
  </tr>
  <tr>
    <td>4</td>
    <td>false</td>
  </tr>
  <tr>
    <td>7</td>
    <td>false</td>
  </tr>
  <tr>
    <td>9</td>
    <td>true</td>
  </tr>
</tbody>
</table>

-----
#### not()
`not` takes a single Boolean as an argument and invert it.

Syntax
```
not(field_expression)
```

Example
```
not(is(products.id, null))
```

SQL output
```
NOT (products.id IS NULL)
```

Return
<table>
<thead>
  <tr>
    <th>id</th>
    <th>not</th>
  </tr>
</thead>
<tbody>
  <tr>
    <td>1</td>
    <td>true</td>
  </tr>
  <tr>
    <td></td>
    <td>false</td>
  </tr>
  <tr>
    <td>3</td>
    <td>true</td>
  </tr>
  <tr>
    <td>4</td>
    <td>true</td>
  </tr>
</tbody>
</table>

-----
#### in()
`in` takes a field expression and a list of values. Return true if that list of values contains the value of that field expression.

Syntax
```
in(field_expression, value_expression, value...)
```

Example
```
in(users.name, 'bob', 'alice', 'jack')
```

SQL output
```
user.name in ('bob', 'alice', 'jack')
```

Return
<table>
<thead>
  <tr>
    <th>name</th>
    <th>in</th>
  </tr>
</thead>
<tbody>
  <tr>
    <td>bob</td>
    <td>true</td>
  </tr>
  <tr>
    <td>alice</td>
    <td>true</td>
  </tr>
  <tr>
    <td>peter</td>
    <td>false</td>
  </tr>
</tbody>
</table>

### Functions to deal with null and zero

Currently available functions:
<table>
  <thead>
    <tr>
      <th>Expression</th>
      <th>Return type</th>
      <th>Description</th>
  </tr>
  </thead>
  <tbody>
    <tr>
      <td>coalesce</td>
      <td>vary</td>
      <td>This function returns the first non-null value in a list</td>
    </tr>
    <tr>
      <td>nullif</td>
      <td>vary</td>
      <td>This function returns NULL if two expressions are equal, otherwise it returns the first expression.</td>
    </tr>
    <tr>
      <td>safe_divide</td>
      <td>vary</td>
      <td>Equivalent to the division operator (X / Y), but returns NULL if an error occurs, such as a division by zero error.</td>
    </tr>
  </tbody>
</table>

#### coalesce()
`coalesce` returns the first non-null value in a list.

Syntax
```
coalesce(val1, val2, ...., val_n)
```

Example
```
coalesce(yearly_payment, quarterly_payment, monthly_payment)
```

Return

| Name  | Yearly Payment | Quarterly Payment | Monthly Payment | Payment (coalesce) |
| ----- | -------------- | ----------------- | --------------- | ------------------ |
| Alice | 70.00          | NULL              | NULL            | 70.00              |
| Billy | NULL           | 35.00             | NULL            | 35.00              |
| Conte | NULL           | NULL              | 6.00            | 6.00               |

#### nullif()
`nullif` This function returns NULL if two expressions are equal, otherwise it returns the first expression.

Syntax
```
nullif(expr1, expr2)
```

Example
```
nullif(sales_target, sales_current)
```

Return

 | Sales Person | Sales Target | Sales Current | Target to be achieved (nullif) |
 | ------------ | ------------ | ------------- | ------------------------------ |
 | Andy         | 10,000       | 10,000        | null                           |
 | Billy        | 23,000       | 18,000        | 23,000                         |
 | Cindy        | 21,000       | 21,000        | null                           |
 | Danny        | 0            | 10,000        | 0                              |

#### safe_divide
`safe_divide`: Equivalent to the division operator (X / Y), but returns NULL if an error occurs, such as a division by zero error.

Syntax
```
safe_divide(val1, val2)
```

Example
```
safe_divide(X, Y)
```

Return

| X   | Y   | safe_divide | normal_division |
| --- | --- | ----------- | --------------- |
| 10  | 5   | 2           | 2               |
| 5   | 0   | null        | ERROR           |
| 11  | 2   | 5.5         | 5.5             |


### Filter Functions (Coming Soon)

The filter function is a list of filter expressions that are applied to a measure calculation. It only works with measure types that perform aggregation.


### Time intelligence functions (Coming Soon)

This type of function is used to process date/time value and support both approaches:

- Truncate a TIMESTAMP or an INTERVAL value based on a specified date part e.g., hour, week, or month
- Extracts a subfield from a date or time value

<table>
<thead>
  <tr>
    <th>Expression</th>
    <th>Return Type</th>
    <th>Description</th>
  </tr>
</thead>
<tbody>
  <tr>
    <td>date_trunc(datetime, time_col: 'year', 'quarter', 'month', 'week', 'day', 'hour', 'minute')</td>
    <td>datetime</td>
    <td>Truncate a TIMESTAMP on secific date part</td>
  </tr>
  <tr>
    <td>now()</td>
    <td>datetime</td>
    <td>Function that returns current time</td>
  </tr>
  <tr>
    <td>day()</td>
    <td>number</td>
    <td>Extract the day from the same timestamp</td>
  </tr>
  <tr>
    <td>month()</td>
    <td>number</td>
    <td>Extract the month from the same timestamp</td>
  </tr>
  <tr>
    <td>year()</td>
    <td>number</td>
    <td>Extract the year from the same timestamp</td>
  </tr>
  <tr>
    <td>quarter()</td>
    <td>number</td>
    <td>Extract the quarter from the same timestamp</td>
  </tr>
  <tr>
    <td>week()</td>
    <td>number</td>
    <td>Extract the week from the same timestamp</td>
  </tr>
  <tr>
    <td>hour()</td>
    <td>number</td>
    <td>Extract the hour from the same timestamp</td>
  </tr>
  <tr>
    <td>minute()</td>
    <td>number</td>
    <td>Extract the minute from the same timestamp</td>
  </tr>
  <tr>
    <td>week_day()</td>
    <td>number</td>
    <td>Return the day number of a specific date (within a week)</td>
  </tr>
  <tr>
    <td>week_num()</td>
    <td>number</td>
    <td>Return the week number of a specific date  (within a year)</td>
  </tr>
  <tr>
    <td>epoch()</td>
    <td>number</td>
    <td>This function returns the number of seconds since ‘1970-01-01 00:00:00’ UTC</td>
  </tr>
</tbody>
</table>

#### epoch
`epoch` returns a Unix timestamp which is the number of seconds that have elapsed since ‘1970-01-01 00:00:00’ UTC.

You can use this function to return a Unix timestamp based on the current date/time or another specified date/time.

Syntax
```
epoch(date)
epoch(datetime)
```

Example
```
epoch(created_at)
```

Return

|      created_at      | epoch(created_at)|
| -------------------- | ---------------- |
| 2018-06-12 09:26:49  |     1528795609   |
| 2018-06-12           |     1528795600   |  -->

## FAQs

### Holistics Expression is case sensitive

**Question**: Can I use `CASE(WHEN:...,THEN:...,ELSE:...)`, `AND()`, `OR()`,...

**Answer**: No, Since Holistics Expression is **case sensitive** and we don't support capitalized letters in our Expression so the exact needs to be followed
* `case(when:...,then:...,else:...)`
* `and()`
* `or()`
* ...

### How to create calculation with only a subset of my current data

**Question**: How can I create a calculation with only a subset of my current data (using condition inside an aggregate function). <br/>
For example, from the eCommerce dataset, what if I want to calculate the total value from the **delivered orders** only (exclude all other cancelled and refunded orders)

**Answer**: Since `Filter function` inside an `Aggregate function` is currently not supported, we recommend that at this moment, you can combine `measure` function with `case when` inside to calculate the data with any specific condition being applied.

```sql
sum(
  case(
    when: order_derived.order_status == 'delivered'
    , then: order_derived.item_value
    , else: null
  )
)
```

### How to handle error Divide by 0

**Question**: When doing division in Business Calculation (field_a/field_b), sometimes I encounter `division by zero` error which is obviously because my Divisor = 0. How should I handle this case?

**Answer**: There are 2 ways to handle this case:

Option 1: Use `safe_divide` syntax.

Option 2: You can add conditional expression in your divisor to return NULL whenever it has the value of 0

```sql
sum(model.field_a)
/
case(
  when: sum(model.field_b) == 0
    , then: null
    , else: sum(model.field_b)
)
```

### Can I add comments?

You can add comments using `//` syntax:

```sql
sum(
  // only take delivered orders
  case(
    when: order_derived.order_status == 'delivered'
    , then: order_derived.item_value
    , else: null
  )
)
```
