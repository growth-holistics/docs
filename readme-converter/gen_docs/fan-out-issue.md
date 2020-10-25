---
title: "Fan-out issue"
id: fan-out-issue
---
In some cases, when exploring you encounter this error `Cannot combine selected fields due to potential fan-out issues.`
[block:image]
{
  "images": [
    {
      "image": [
        "https://files.readme.io/f3061b3-fan-our-issue.png",
        "fan-our-issue.png",
        1167,
        726,
        "#fdfdfd"
      ]
    }
  ]
}
[/block]

[block:api-header]
{
  "title": "Why you encounter this error"
}
[/block]
Fan-out happens when you **LEFT JOIN** two data models with **one-to-many** relationship, but the table with `one column` is on the left and the table with `many column` on the right. 

For example, you are working on an ecommerce dataset that contains two data models `Order Items` and `Orders`.
[block:image]
{
  "images": [
    {
      "image": [
        "https://files.readme.io/26b1135-orders_order-items.png",
        "orders_order-items.png",
        705,
        502,
        "#f5f7f8"
      ]
    }
  ]
}
[/block]
Let's say when exploring this set of Data, if you use any field from `order_items`, for example, `order_items.order_id` then **delivery_attempts** will be duplicated and normally sum on the number of delivery will be wrong.
[block:image]
{
  "images": [
    {
      "image": [
        "https://files.readme.io/da16072-explore-fan-out.png",
        "explore-fan-out.png",
        1168,
        748,
        "#faf8f9"
      ]
    }
  ]
}
[/block]
Since our current mechanism will find a join path (LEFT JOIN by default) from the data model that has aggregations (measures) to the data model that does not, the fan-out issue occurs. 

In the abovementioned case, you use measure field `SUM(orders."delivery_attempts")` of **orders** data model and non-measure field `order_items.order_id` of **order_items** data model. 
Since the relationship between `orders` and `order_items` is **one-to-many**, the underlying query will be generated as below
[block:code]
{
  "codes": [
    {
      "code": "SELECT\n  T1.\"order_id\" AS \"order_id\",\n  SUM(T0.\"delivery_attempts\") AS \"delivery_attempts\"\nFROM\n  \"ecommerce\".\"orders\" T0\n  LEFT JOIN \"ecommerce\".\"order_items\" T1 ON T0.\"id\" = T1.\"order_id\"\nWHERE\n  T0.\"id\" < 2200\nGROUP BY 1\nORDER BY 2 DESC\nLIMIT 500",
      "language": "sql"
    }
  ]
}
[/block]

[block:api-header]
{
  "title": "What have we done to solve the issue"
}
[/block]
In order to solve this issue, Holistics has modified the underlying query to get the distinct value when the fan-out issue happens.

Specifically, when the measure/aggregation is on the dimension model instead of the fact model, we will calculate the measure first inside the dimension model before executing the join.

For example, let take the example above, when we sum the `delivery_attempts`, this query will run first inside `order` model to calculate total `delivery_attempts` for each order_id. Let's call this Set A
[block:code]
{
  "codes": [
    {
      "code": "SELECT\n  T0.\"order_id\" AS \"order_id\",\n  SUM(T0.\"delivery_attempts\") AS \"total_delivery_attempts\"\nFROM\n  \"ecommerce\".\"orders\" T0\nWHERE\n  T0.\"id\" < 2200\nGROUP BY 1\nORDER BY 2 DESC",
      "language": "sql"
    }
  ]
}
[/block]

After that, we will execute the join from `order_items` to `orders` as normal and select Distinct `order_id` from `order_items` model. Let's call this Set B
[block:code]
{
  "codes": [
    {
      "code": "SELECT\n  distinct T0.\"order_id\" AS \"order_id\"\nFROM\n  \"ecommerce\".\"order_items\" T0\n  LEFT JOIN \"ecommerce\".\"orders\" T1 ON T0.\"order_id\" = T1.\"id\"\nWHERE\n  T0.\"id\" < 2200",
      "language": "sql"
    }
  ]
}
[/block]

Finally, we will Full Join Set A and Set B, select `order_id` from Set B and `total_delivery_attempts` from Set A. By doing this, the order_id will be unique and fan-out issue no longer exists. 

The final query will be:
[block:code]
{
  "codes": [
    {
      "code": "With total_delivery_attemps as (\n  SELECT\n  \tT0.\"order_id\" AS \"order_id\",\n  \tSUM(T0.\"delivery_attempts\") AS \"total_delivery_attempts\"\n  FROM\n  \t\"ecommerce\".\"orders\" T0\n  WHERE\n  \tT0.\"id\" < 2200\n  GROUP BY 1\n  ORDER BY 2 DESC\n )\n , distinct_order_id as (\n   SELECT\n  \t\tdistinct T0.\"order_id\" AS \"order_id\"\n   FROM\n   \t\t\"ecommerce\".\"order_items\" T0\n   LEFT JOIN \n   \t\t\"ecommerce\".\"orders\" T1 ON T0.\"order_id\" = T1.\"id\"\n   WHERE\n   \t\tT0.\"id\" < 2200\n )\n \n SELECT\n \t\tT1.\"order_id\"\n \t\tT0.\"total_delivery_attempts\"\n FROM\n \t\ttotal_delivery_attemps T0\n FULL JOIN \n \t\tdistinct_order_id T1 on T0.\"order_id\" = T1.\"order_id\"\n ",
      "language": "sql"
    }
  ]
}
[/block]

[block:api-header]
{
  "title": "Notes"
}
[/block]
Please remember that we have handled the fan-out issues from our side only if we know the aggregated function of your measure. With that being said, for now if your measure is an only basic calculation (COUNT, SUM, AVG,...), you can use our **aggregation in our dataset exploration** interface. 

On the contrary, if you **measure is created inside model**, there will be high possibility that we cannot guess our aggregation function thus causing the fan-out issues.
[block:image]
{
  "images": [
    {
      "image": [
        "https://files.readme.io/6566064-measure.png",
        "measure.png",
        1404,
        737,
        "#faf9f9"
      ]
    }
  ]
}
[/block]
