---
title: "Cannot combine fields due to fan-out issues?"
description: "Fan-out happens when a one-to-many join duplicates aggregate measures, how Holistics auto-resolves it for AQL, and how to fix the cases it can't catch."
id: troubleshooting-fanout
slug: /docs/joins/troubleshooting-fanout
---
In some cases, when exploring you encounter this error `Cannot combine selected fields due to potential fan-out issues.`

<img alt="" title="" src="https://cdn.holistics.io/docs/readme/f3061b3-fan-our-issue.png" width="1167" height="726" />

## Why does fan-out issue happen in real-life?
Fan-out happens when you **LEFT JOIN** two data models with **one-to-many** relationship, that one row of your model on the left can match up with multiple rows in your joined table on the right. So, aggregate functions like COUNT or SUM may include duplicates, throwing off the results.

*For example*, you are working on an ecommerce dataset that contains two data models `users` and `orders` with **one-to-many** relationship as below diagram.

Let's say when exploring this set of Data, if you use any field from `orders` with a measure from `users`, the fan-out issue occurs. For example, you want to know total users have activities (`orders.status` is not null) on your ecommerce platform.

<img alt="Fan Out Issue" title="" src="https://cdn.holistics.io/docs/faqs/fanout/fan-out-issue.jpg" width="1827" height="1125" />

In this case, you use measure field  `users.total_users` (`COUNT(users."id")`) of `users` data model and non-measure field `orders.status`  of `orders` data model. Since the relationship between `users` and `orders` is **one-to-many**, we say that a *fanout* has occurred. The measure `users.total_users` (`COUNT(users."id")`) will be duplicated and normally count of the user will be wrong.

The underlying query will be generated as below:
```sql
SELECT
  T1."user_id" AS "user_id",
  COUNT(T0."id") AS "total_user"
FROM
  "ecommerce"."users" T0
  LEFT JOIN "ecommerce"."order" T1 ON T0."id" = T1."user_id"
WHERE
  T0."id" < 2200 and T0."status" is not null
GROUP BY 1
ORDER BY 2 DESC
LIMIT 500
```


## What have we done to solve the issue

:::info Note:
Holistics would auto-resolve this fan-out issue for the Aggregations and Business Calculation in our Dataset exploration UI or measure defined using AML (only in 4.0). However, we do not support solving the fan-out problems when using measures created in the 3.0 Data Model layer.
:::

In order to solve this issue, Holistics has modified the underlying query to get the distinct value when the fan-out issue happens.

Specifically, when the measure/aggregation is on the dimension model instead of the fact model, we will calculate the measure first inside the dimension model before executing the join.

For example, let take the example above, when we count the `user.id`, this query will run first inside `user` model to calculate total `user` for each `user_id`. Let's call this Set A
```sql
SELECT
  T0."id" AS "user_id",
  COUNT(T0."id") AS "total_user"
FROM
  "ecommerce"."users" T0
WHERE
  T0."id" < 2200
GROUP BY 1
ORDER BY 2 DESC
```


After that, we will execute the join from `orders` to `users` as normal and select distinct `user_id` from `order` model. Let's call this Set B
```sql
SELECT
  distinct T0."id" AS "user_id"
FROM
  "ecommerce"."users" T0
  LEFT JOIN "ecommerce"."order" T1 ON T0."id" = T1."user_id"
WHERE
  T0."id" < 2200 AND T1."status" is not null
```


Finally, we will execute Inner Join Set A and Set B, select `user_id` from Set B and `total_user` from Set A. By doing this, the `user_id` will be unique and fan-out issue no longer exists.

The final query will be:
```sql
WITH total_actived_users AS (
	SELECT
	  T0."id" AS "user_id",
	  COUNT(T0."id") AS "total_users "
	FROM
	  "ecommerce"."users" T0
	WHERE
	  T0."id" < 2200
	GROUP BY 1
	ORDER BY 2 DESC
 )
 , distinct_user_id AS (
   SELECT
  		DISTINCT T0."id" AS "user_id"
   FROM
   		"ecommerce"."users" T0
   LEFT JOIN
   		"ecommerce"."orders" T1 ON T0."id" = T1."user_id"
   WHERE
   		T0."id" < 2200 AND T1."status" IS NOT NULL
 )

 SELECT
 		T1."user_id",
 		T0."total_users"
 FROM
 		total_actived_users T0
 INNER JOIN
 		distinct_user_id T1 ON T0."user_id" = T1."user_id"

```


## Why do you still encounter this fan-out issue? How to solve?

In Holistics, the fan-out issue happens **when your custom measure is defined by your own SQL logic**, and (for now) we're unable to analyze the SQL semantic (of your measure) to handle the fan-out issue.

If you use either **Aggregation Function** or **Business Calculation** in our Dataset explore or **defining measure using AML** (only in 4.0), the issue will be solved.

Let's deep dive into our solutions to protect yourself from the fan-out issues.

### Use aggregation or business calculation on the dataset exploration UI

- If your measure is only a **basic calculation** (COUNT, SUM, AVG,...), you can use our **Aggregation in our dataset exploration** instead of creating a custom measure in the modeling layer.

<img alt="" title="" src="https://cdn.holistics.io/docs/readme/6566064-measure.png" width="1404" height="737" />

Just drag whatever field was originally nested in your custom measure definition, and place that field in the y-axis field. Holistics will naturally assign an aggregation to that field, most likely a `count`. You can then proceed to click on the drop-down icon on the right side of the field box to select a different aggregation.

- For **composite measure**, we advise that you use **Business calculation.** For example, when you need to divide one measure by another measure or need to use `case...when`
```sql
safe_divide(
  sum(
    case(
      when: public_appointments.status == 'Quote Requested', then: 0,
      when: public_appointments.status == 'Incomplete', then: 0,
      else: 1
    )
  ),
  sum(
    case(
      when: public_appointments.status == 'Incomplete', then: 0,
      else: 1
    )
  )
)
```

### Writing the measure using AML syntax (only in 4.0)

If writing the [measure using AML](/reference/aml/field#measure), we have a mechanism to cope with fan-out.

By using our aggregation_type (`'count' | 'count distinct' | 'sum' | 'avg' | 'max' | 'min'`), we can easily detect the aggregation type of a field and prevent fanout issues.

<img alt="Handle fan-out issue using AML syntax" title="" src="https://cdn.holistics.io/docs/faqs/fanout/handle-fan-out-using-AML.png" width="559" height="143" />

In case you want to use composite measure, as a workaround, you can use field **@aml**
 instead of **@sql**. Please refer to the example below with the use case in that you would like to divide one measure by another measure:

<img alt="Handle fan-out issue using AML field" title="" src="https://cdn.holistics.io/docs/faqs/fanout/handle-fan-out-using-AML-field.png" width="524" height="327" />

However, do note that we have not supported `aml` field in the UI mode so, at the moment, you should not edit the `measure a_b` in the UI mode.


