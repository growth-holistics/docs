---
title: "Cannot combine fields due to fan-out issues?"
id: fan-out-issue
---
In some cases, when exploring you encounter this error `Cannot combine selected fields due to potential fan-out issues.`

![](https://cdn.holistics.io/docs/readme/f3061b3-fan-our-issue.png)

## Why you encounter this error
Fan-out happens when you **LEFT JOIN** two data models with **one-to-many** relationship, but the table with `one column` is on the left and the table with `many column` on the right. 

For example, you are working on an ecommerce dataset that contains two data models `Order Items` and `Orders`.
![](https://cdn.holistics.io/docs/readme/26b1135-orders_order-items.png)
Let's say when exploring this set of Data, if you use any field from `order_items`, for example, `order_items.order_id` then **delivery_attempts** will be duplicated and normally sum on the number of delivery will be wrong.
![](https://cdn.holistics.io/docs/readme/da16072-explore-fan-out.png)
Since our current mechanism will find a join path (LEFT JOIN by default) from the data model that has aggregations (measures) to the data model that does not, the fan-out issue occurs. 

In the aforementioned case, you use measure field `SUM(orders."delivery_attempts")` of **orders** data model and non-measure field `order_items.order_id` of **order_items** data model. 
Since the relationship between `orders` and `order_items` is **one-to-many**, the underlying query will be generated as below
```sql
SELECT
  T1."order_id" AS "order_id",
  SUM(T0."delivery_attempts") AS "delivery_attempts"
FROM
  "ecommerce"."orders" T0
  LEFT JOIN "ecommerce"."order_items" T1 ON T0."id" = T1."order_id"
WHERE
  T0."id" < 2200
GROUP BY 1
ORDER BY 2 DESC
LIMIT 500
```


## What have we done to solve the issue

:::note Note:
Holistics would auto-resolve this fan-out issue for the Aggregations and Business Calculation in our Dataset exploration UI or measure defined using AML (only in 4.0). However, we do not support solving the fan-out problems when using measures created in the 3.0 Data Model layer.
:::

In order to solve this issue, Holistics has modified the underlying query to get the distinct value when the fan-out issue happens.

Specifically, when the measure/aggregation is on the dimension model instead of the fact model, we will calculate the measure first inside the dimension model before executing the join.

For example, let take the example above, when we sum the `delivery_attempts`, this query will run first inside `order` model to calculate total `delivery_attempts` for each order_id. Let's call this Set A
```sql
SELECT
  T0."id" AS "order_id",
  SUM(T0."delivery_attempts") AS "total_delivery_attempts"
FROM
  "ecommerce"."orders" T0
WHERE
  T0."id" < 2200
GROUP BY 1
ORDER BY 2 DESC
```


After that, we will execute the join from `order_items` to `orders` as normal and select Distinct `order_id` from `order_items` model. Let's call this Set B
```sql
SELECT
  distinct T0."order_id" AS "order_id"
FROM
  "ecommerce"."order_items" T0
  LEFT JOIN "ecommerce"."orders" T1 ON T0."order_id" = T1."id"
WHERE
  T0."id" < 2200
```


Finally, we will execute Inner Join Set A and Set B, select `order_id` from Set B and `total_delivery_attempts` from Set A. By doing this, the order_id will be unique and fan-out issue no longer exists. 

The final query will be:
```sql
With total_delivery_attemps as (
  SELECT
  	T0."order_id" AS "order_id",
  	SUM(T0."delivery_attempts") AS "total_delivery_attempts"
  FROM
  	"ecommerce"."orders" T0
  WHERE
  	T0."id" < 2200
  GROUP BY 1
  ORDER BY 2 DESC
 )
 , distinct_order_id as (
   SELECT
  		distinct T0."order_id" AS "order_id"
   FROM
   		"ecommerce"."order_items" T0
   LEFT JOIN 
   		"ecommerce"."orders" T1 ON T0."order_id" = T1."id"
   WHERE
   		T0."id" < 2200
 )
 
 SELECT
 		T1."order_id"
 		T0."total_delivery_attempts"
 FROM
 		total_delivery_attemps T0
 INNER JOIN 
 		distinct_order_id T1 on T0."order_id" = T1."order_id"
 
```


## How to avoid fan-out issue in your report

Please remember that we have handled the fan-out issues from our side only if we know the aggregated function of your measure. With that being said, for now if your measure is an only basic calculation (COUNT, SUM, AVG,...), you can use our **aggregation in our dataset exploration** interface.

![](https://cdn.holistics.io/docs/readme/6566064-measure.png)

On the contrary, if you **measure is created inside the model**, there will be high possibility that we cannot guess our aggregation function thus causing the fan-out issues.

<!--In Holistics, the fan-out warning should only appear when you're using a custom measure, because we only auto-handle fan-out for measures with an explicit aggregation type. If your measure is created inside modeling layer using SQL, there will be high possibility that we cannot guess our aggregation function thus causing the fan-out issues.

There are some solutions to avoid the error in this situation:

### Use Aggregation or Business calculation on the Dataset Exploration 
UI Aggregation functions or Business calculation uses our Holistics syntax. By using them, we know that there could be a fanout, but we also know that the fanout issue is resolved by analyzing the Aggregation functions or the Business calculation. Therefore, the query is generated correctly.

- If your measure is only a basic calculation (COUNT, SUM, AVG,...), you can use our **Aggregation in our dataset exploration** interface instead of creating a custom measure in the modeling layer.

![](https://cdn.holistics.io/docs/readme/6566064-measure.png)

Just drag whatever field was originally nested in your custom measure definition, and place that field in the y-axis field. Holistics will naturally assign an aggregation to that field, most likely a `count`. You can then proceed to click on the drop-down icon on the right side of the field box to select a different aggregation.

- For composite measure, we advise that you use **Business calculation.** For example, when you need to divide one measure by another measure or need to use `case...when`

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

### Using AML syntax (only in 4.0)

If writing the [measure using AML](/docs/as-code/aml/field#measure), we have a mechanism to cope with fan-out.

By using our aggregation_type (`'count' | 'count distinct' | 'sum' | 'avg' | 'max' | 'min’`), we can easily detect the aggregation type of a field and prevent fanout issues.

![Handle fan-out issue using AML syntax](https://cdn.holistics.io/docs/faqs/fanout/handle-fan-out-using-AML.png)

In case you want to use composite measure, as a workaround, you can use field **@aml**
 instead of **@sql**. Please refer to the example below with the use case in that you would like to divide one measure by another measure:

![Handle fan-out issue using AML field](https://cdn.holistics.io/docs/faqs/fanout/handle-fan-out-using-AML-field.png)

However, do note that we have not supported `aml` field in the UI mode so, at the moment, you should not edit the `measure a_b` in the UI mode.-->
