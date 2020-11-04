---
title: When and how to use a Date Dimension Model?
---

## Data changes when your date dimension changes

Let's say you have an Ecommerce dataset with `orders` and `users` model having a relationship like so:

![](https://holistics-cdn.s3.amazonaws.com/docs/v3/how-to-use-date-dim-model/user-and-order.png)

You want to place **number of signups daily** and **number of orders daily** in the same report:

![](https://holistics-cdn.s3.amazonaws.com/docs/v3/how-to-use-date-dim-model/table-same-report.png)

Using the dataset above, you may drag in two measures **Signups Count**, **Orders Count**, and for date dimension you may use **Sign Up Date:**

![](https://holistics-cdn.s3.amazonaws.com/docs/v3/how-to-use-date-dim-model/dragging-measures.png)

Unfortunately, this is not the correct result. Because of the relationship `orders.user_id - users.id` in the dataset, using **Sign Up Date** here will give you **number of orders created by users who registered at a certain date** (Which is not what you want)


-   SQL

    ```sql
    select
    	u.sign_up_date
    	, count(distinct u.id) as signups_count -- Correct
    	, count(o.id) as orders_count -- Incorrect
    from orders o
    left join users u on o.user_id = u.id
    ```

Similarly, if you use **Order Date,** you will get the correct orders count, but for users you would get **number of users who placed orders at a certain date** (Also not what you want)

-   SQL

    ```sql
    select
    	o.order_date
    	, count(distinct u.id) as signups_count -- Incorrect
    	, count(o.id) as orders_count -- Correct
    from orders o
    left join users u on o.user_id = u.id
    ```

The correct reporting logic would be:

-   First, aggregate number of signups to daily level
-   Next, aggregate number of orders to daily level
-   Finally, combine the two aggregations
-   What we want, in SQL term, is something like this:

    ```sql
    with aggr_orders as (
    	select order_date, count(id) as orders_count from orders group by 1
    )

    , aggr_users as (
    	select sign_up_date, count(id) as users_count from users group by 1
    )

    -- combine
    select
    	coalesce(ao.order_date, au.sign_up_date) as report_date
    	, ao.orders_count
    	, au.users_count
    from aggr_orders ao
    full join aggr_users au on ao.order_date = au.sign_up_date
    ```

How to replicate the effect of the SQL above with Holistics? This is where creating a new `dim_dates` model comes in handy.

## How to create and use `dim_dates` model

If you are exploring data from one model, then you can use any **date** field in that data model as input in **Settings**.

However, if your dataset is comprised of multiple data models, each of which has its own date field, then we highly recommend creating a `dim_dates` model to use as the **spine** of the report.

### **Step 1: Create a `dim_dates` model with a `date` field**

The `dim_dates` model is basically a SQL model that produces a full list of dates between a **start date** and **end date,** each row contains a unique date value.

Go to **Data Modeling** tab > Select the Data Warehouse > Select the folder you want to create this `dim_dates` model > Click **Create Data Model** > **Data Transform**

The sample code below is in PostgreSQL, but the general logic still applies to other database types.

```sql
SELECT
  *
FROM generate_series (
  '2017-01-01'::date,
  '2025-01-01'::date,
  '1 day'::interval
) date_d
```

You may add more columns to extract other information from the date and create a full date reference table (for example, weekday, week number, month name etc...), but we will go with one column for simplicity's sake.

Click **Run** and **Save** the model.

![](https://holistics-cdn.s3.amazonaws.com/docs/v3/how-to-use-date-dim-model/create-date-dim-model-results.png)

### **Step 2: Link all models that contain the metrics to the `dim_dates` model.**

Go to **Data Modeling** tab > **Relationships** > Select the `dim_dates` model we have just created > **Create Relationships**

-   **At From:** Choose the date field from the data models we want to link to (i.e. **`users.signup_date`**)
-   **At To:** Choose the **`date_d`** field of the `dim_dates` model
-   Relationship type: select `**n - 1**` relationship. Make sure that `dim_dates.date_d` is at the **one** end the relationship.

The final result will look something like the image below

![](https://holistics-cdn.s3.amazonaws.com/docs/v3/how-to-use-date-dim-model/relationship.png)

### **Step 3: Use the `date_d` field in the report**

Drag in the Date field from the `dim_dates` model to report the numbers along with it. Note that if in the `dim_dates` model you use a future date instead of `current_date` as the end of the date series, you will need to add a filter to show only rows up to the current date:

![](https://holistics-cdn.s3.amazonaws.com/docs/v3/how-to-use-date-dim-model/add-conditions.png)

When adding the exploration to a dashboard, remember to filter on the Date dimension instead of the **Order Date** or **Sign Up Date:**

![](https://holistics-cdn.s3.amazonaws.com/docs/v3/how-to-use-date-dim-model/dim-date.gif)

## Why the extra modeling step?

**Update:** we're researching an improvement to reduce the extra setup steps required, while maintaining the modeling structure.

**1. Compare measures based on one date field**

Using the same **date_d** field for all measures will make sure that the measures are calculated based on that **date_d** field. Using different date fields will still generate a result, but the meaning of the measures will be different as mentioned in the **Context** section.

**2. Ensure no date is missing in your report**

In case you have no user sign up and no orders placed on a particular date, that date will not appear in the final report. Using a `dim_dates` model that provides a date spine for your report will ensure that all dates are reported, including the ones with no data.

**3. Re-usability**

After creating the `dim_dates` model, we can reuse it in other visualization types and widgets as well. This will save your time in the future.     
