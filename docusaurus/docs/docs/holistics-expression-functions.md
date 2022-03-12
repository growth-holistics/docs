---
title: "Holistics Expression Functions"
---


## Aggregators


Aggregators are functions that group values of multiple rows into a single summary value. They are equivalent to aggregation functions that SQL supports (SUM, COUNT, AVG, MAX, MIN,...).

---
### count

    count(field)

**Description**	

Counts the total number of items in a group, not including NULL values.	

**Return type**

Whole Number	

**Example**

COUNT(orders.id)

---

### count_distinct

    count_distinct(field)

**Description**	

Counts the total number of distinct items in a group, not including NULL values.	

**Return type**

Whole Number	

**Example**

COUNTD(orders.id)

---

### average

    average(field)	

**Description**	

Averages the values of items in a group, not including NULL values.	

**Return type**

Vary	

**Example**

AVG(orders.id)

---

### min

    min(field)		

**Description**	

Computes the item in the group with the smallest numeric value.	

**Return type**

Vary	

**Example**

MIN(order_item.quantity)

---

### max

    max(field)	

**Description**	

Computes the item in the group with the largest numeric value.	

**Return type**

Vary	

**Example**

MAX(order_item.quantity)

---

### sum
    sum(field)	

**Description**	

Sums the total number of items in a group, not including NULL values.	

**Return type**

Number	

**Example**

SUM(order_item.quantity)

---


### median
    median(field)	

**Description**	

Computes the median of an expression, which is the value that the values in the expression are below 50% of the time.	

**Return type**

Number	

**Example**

MEDIAN(order_item.quantity)

---

### stdev
    stdev(field)		

**Description**	

Returns the standard deviation (sample) of the column created by expression unless expression defines a column of lists, in which case returns the standard deviation (sample) of each list.	.	

**Return type**

Number	

---

### stdevp
    stdevp(field)		

**Description**	

Returns the standard deviation (population) of the column created by expression unless expression defines a column of lists, in which case returns the standard deviation (population) of each list.	

**Return type**

Number

---

### var
    var(field)			

**Description**	

Returns the variance (sample) of the column created by expression unless expression defines a column of lists, in which case returns the variance (sample) of each list.	


**Return type**

Number

---

### varp
    varp(field)			

**Description**	

Returns the variance (population) of the column created by expression unless expression defines a column of lists, in which case returns the variance (population) of each list.	

**Return type**

Number

## Logical Functions

Logical functions return value based on some logical conditions.

--- 

### case when
    case(when: condition_expression, then: value_expression, else: value_expression)			

**Description**	

The CASE statement goes through conditions and returns a value when the first condition is met (like an IF-THEN-ELSE statement).

**Return type**

Vary

**Example**

Given a Holistics expression as below:

```
case(
when: users.gender == 'm', then: 'male',
when: users.gender == 'f', then: 'female',
else: 'others'
)
```

The SQL output would be: 

```
Case 
  When users.gender = 'm' then 'male'
  When users.gender = 'f' then 'female'
  Else 'others'
End

```

And the result would be:  

| gender | case   |
| ------ | ------ |
| m      | male   |
| f      | female |
| m      | male   |

---

### and()	
    and(condition_expression, ...)			

**Description**	

Logical AND compares between two Booleans as expression and returns true when both expressions are true.

**Return type**

Boolean	

**Example**

Given a Holistics expression as below:

```
and(
    products.id >= 2,
    products.id <= 8
  )
```

The SQL output would be: 
```
(
(products.id >= 2.0) AND (products.id <= 8.0)
)
```

And the result would be:  

| id  | and   |
| --- | ----- |
| 1   | false |
| 2   | true  |
| 8   | true  |
| 9   | false |


--- 

### or()		
    or(condition_expression, ...)		

**Description**	

Logical OR compares two Booleans as expression and returns true when one of the expressions is true.

**Return type**

Boolean	

**Example**

Given a Holistics expression as below:

```
or(condition_expression, ...)
```

The SQL output would be: 
```
or(
    products.id <= 2,
    products.id >= 8
  )
```

And the result would be:  

| id  | or    |
| --- | ----- |
| 1   | true  |
| 4   | false |
| 7   | false |
| 9   | true  |

---

### not()			
    not(field_expression)		

**Description**	

Logical NOT takes a single Boolean as an argument and invert it.

**Return type**

Boolean	

**Example**

Given a Holistics expression as below:

```
not(is(products.id, null))
```

The SQL output would be: 
```
NOT (products.id IS NULL)
```

And the result would be:  

| id  | not   |
| --- | ----- |
| 1   | true  |
|     | false |
| 3   | true  |
| 4   | true  |

--- 


---

### in()			
    in(field_expression, value_expression, value...)	

**Description**	

`in` operator takes a field expression and a list of values. Return true if that list of values contains the value of that field expression.

**Return type**

Boolean	

**Example**

Given a Holistics expression as below:

```
in(users.name, 'bob', 'alice', 'jack)
```

The SQL output would be: 
```
user.name in ('bob', 'alice', 'jack)
```

And the result would be:  

| name  | in    |
| ----- | ----- |
| bob   | true  |
| alice | true  |
| peter | false |


## Functions to deal with null and zero

### coalesce				
    coalesce(val1, val2, ...., val_n)

**Description**	

This function returns the first non-null value in a list

**Return type**

Vary	

**Example**

Given a Holistics expression as below:
```
coalesce(yearly_payment, quarterly_payment, monthly_payment)
```

The result would be:  

| Name  | Yearly Payment | Quarterly Payment | Monthly Payment | Payment (coalesce) |
| ----- | -------------- | ----------------- | --------------- | ------------------ |
| Alice | 70.00          | NULL              | NULL            | 70.00              |
| Billy | NULL           | 35.00             | NULL            | 35.00              |
| Conte | NULL           | NULL              | 6.00            | 6.00               |


---

### nullif()				
    nullif(expr1, expr2)

**Description**	

This function returns NULL if two expressions are equal, otherwise it returns the first expression.

**Return type**

Vary	

**Example**

Given a Holistics expression as below:
```
nullif(sales_target, sales_current)
```

The result would be:  

| Sales Person | Sales Target | Sales Current | Target to be achieved (nullif) |
| ------------ | ------------ | ------------- | ------------------------------ |
| Andy         | 10,000       | 10,000        | null                           |
| Billy        | 23,000       | 18,000        | 23,000                         |
| Cindy        | 21,000       | 21,000        | null                           |
| Danny        | 0            | 10,000        | 0                              |

---

### safe_divide				
    safe_divide(val1, val2)

**Description**	

Equivalent to the division operator (X / Y), but returns NULL if an error occurs, such as a division by zero error.

**Return type**

Vary	

**Example**

Given a Holistics expression as below:
```
safe_divide(X, Y)
```

The result would be:  

| X   | Y   | safe_divide | normal_division |
| --- | --- | ----------- | --------------- |
| 10  | 5   | 2           | 2               |
| 5   | 0   | null        | ERROR           |
| 11  | 2   | 5.5         | 5.5             |

## Filter Functions (Coming Soon)

The filter function is a list of filter expressions that are applied to a measure calculation. It only works with measure types that perform aggregation.

## Time Intelligence functions (Coming Soon)

This type of function is used to process date/time value and support both approaches:

- Truncate a TIMESTAMP or an INTERVAL value based on a specified date part e.g., hour, week, or month
- Extracts a subfield from a date or time value

--- 

### date_trunc				
    date_trunc(datetime, time_col: 'year', 'quarter', 'month', 'week', 'day', 'hour', 'minute')

**Description**	

Truncate a TIMESTAMP on secific date part


**Return type**

datetime		

---

### now()					
    now()

**Description**	

Function that returns current time


**Return type**

datetime		

---

### day()					
    now()

**Description**	

Extract the day from a given timestamp


**Return type**

number			

---


### month()						
    month()	

**Description**	

Extract the month from a given timestamp

**Return type**

number			


---


### year()						
    year()	

**Description**	

Extract the year from a given timestamp

**Return type**

number			

---

### quarter()							
    quarter()		

**Description**	

Extract the quarter from a given timestamp

**Return type**

number			

---

### week()								
    week()			

**Description**	

Extract the week from a given timestamp

**Return type**

number			

---


### hour()									
    hour()				

**Description**	

Extract the hour from a given timestamp

**Return type**

number			

---

### minute()										
    minute()					

**Description**	

Extract the minute from a given timestamp

**Return type**

number			

---

### week_day()											
    minute()					

**Description**	

Return the day number of a specific date (within a week)

**Return type**

number			

---

### week_num()											
    week_num()						

**Description**	

Return the week number of a specific date (within a year)

**Return type**

number			

---
### epoch				
    epoch(date)
    epoch(datetime)

**Description**	

`epoch` returns a Unix timestamp which is the number of seconds that have elapsed since ‘1970-01-01 00:00:00’ UTC.

You can use this function to return a Unix timestamp based on the current date/time or another specified date/time.

**Return type**

Vary	

**Example**

Given a Holistics expression as below:
```
epoch(created_at)
```

The result would be:  

| created_at          | epoch(created_at) |
| ------------------- | ----------------- |
| 2018-06-12 09:26:49 | 1528795609        |
| 2018-06-12          | 1528795600        |









    
























