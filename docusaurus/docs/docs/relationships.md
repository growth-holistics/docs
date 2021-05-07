---
title: "Joining Models using Relationships"
---

Once you've properly created your data models, you can "link/join" them together using our Relationships concept. This concept is similar to how you define 'foreign key relationship' between 2 SQL tables.

This step is needed for Holistics to understand the relationships between your models. When building the reports, Holistics uses this information to construct the right SQL joins between the tables.

## Creating relationship

To create a relationship:
1. Go to the model view
2. At a Dimension field, click on Context Menu -> Add Relationship
3. Choose the destination model and field you want to link it to.
4. Currently Holistics support **one-to-one (1-1)** and **one-to-many (1-n)** relationships


For example, I will connect **contestants** model and **users** model by adding a relationship on **email** field:

![relationship](https://res.cloudinary.com/holistics/image/upload/v1586769429/rls_pdaqrl.gif "relationship")

**Editing and Deleting Relationship:** You can edit or delete a relationship by clicking on the three dot (...) icon on the right side. You can only delete a relationship when it is not active in your dataset.


Once you define the relationships, Holistics show you how the models are linked together.

![](https://cdn.holistics.io/docs/readme/601d194-relationships.png)



<!-- When viewing relationship diagram, you can use the mouse wheel to zoom in (roll forward) or zoom out (roll backward) the diagram wherever the mouse pointer is.

![rls](https://res.cloudinary.com/holistics/image/upload/v1586770063/Screen_Shot_2020-04-13_at_4.27.16_PM_kbu8vk.png "rls") -->


## Automatic Relationship Creations

In some databases where defining foreign key relationships is supported, Holistics will automatically detect the underlying database relationships and automatically create them for you.

Currently, the list of supported databases are: 
- PostgreSQL
- MySQL
- Microsoft SQL Server
- Redshift


## Relationship with Composite Keys

There are cases where models must be joined on two keys. For example, last year's sales aggregation by cities vs. this year's sales aggregation by cities:

![](https://cdn.holistics.io/docs/readme/798f2a6-two_keys.png)

The intended query is:
```sql
select
    ty.city
    , ty.month
    , sales_this_year
    , sales_last_year
from this_year ty
join last_year ly 
    on ty.city = ly.city and ty.month = ly.month -- using two keys
```

In Holistics, to replicate this behavior, you can concatenate the individual keys to create compound keys (using Custom Dimensions), and add a relationship on these fields.

![](https://cdn.holistics.io/docs/readme/457d5db-one_key.png)

With this approach, the generated query will be like:
```sql
select
    ty.city
    , ty.month
    , sales_this_year
    , sales_last_year
from this_year ty
join last_year ly 
    on concat(ty.city, ty.month) = concat(ly.city, ly.month) -- using one compound key
```

## Handling many-to-many (n-n) relationship

It is not possible to specify a many-to-many (n - n) relationship directly. To join models with n - n relationship, you will need a junction model so that the relationships is turned in to 1 - n - 1.

Consider the following case, where you have two models `products` and `merchants`. Products can have multiple merchants, and a merchant can provide many products.

![](https://cdn.holistics.io/docs/readme/3f72246-many_to_many.png)

To join these two models, you will need a `products_merchants` junction model:

![](https://cdn.holistics.io/docs/readme/9f76307-junction.png)

After that, you are good to explore datasets with those 3 data models.

If you decide to write a query to transform data, you can write like this:
```sql
select
    p.id as product_id
    , p.name as product_name
    , p.price
    , m.name as merchant_name
    , m.address as merchant_address
from products_merchants pm
left join products p on pm.product_id = p.id
left join merchants m on pm.merchant_id = m.id
```

<!-- For example, you have already added foreign keys for your tables (Users, Orders, Order Items, Products).

![](https://cdn.holistics.io/v3/relationships/fk.png)

If you create table models from those tables, we will rely on the foreign keys (FK) to apply relationships accordingly.

![](https://cdn.holistics.io/v3/relationships/rls-list.png) -->

