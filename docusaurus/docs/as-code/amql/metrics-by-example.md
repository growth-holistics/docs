---
title: 'Metrics By Examples'
---

### Simple aggregation

<iframe width="100%" height="412" src="https://www.youtube.com/embed/jJ024CxEC3M" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>

Simple aggregation works by taking a table and an expression to evaluate over each row of that table.

```js title="Total Price of all Products after Discount"
// `products` source table expression can be omitted
products | sum(products.price * products.discount)
```

```js title="Average Ordered Quantity of Order Items"
avg(order_items.quantity)
```

```js title="Average Ordered Quantity of Order Items over the Last 3 Months"
avg(order_items.quantity) | where(order_items.created_at matches @(last 3 months))
```

### Aggregation with scalar functions
```js title="Average Price of Product"
sum(products.price) / count(products.id)
```

```js title="Total Actual Product Price"
products | sum(products.price * products.discount)
```

### Metrics that involve multiple models

```js title="Gross Merchandise Value (GMV)"
order_items | select(order_items.quantity * products.price) | sum()

// or more succinctly
order_items | sum(order_items.quantity * products.price)
```

```js title="GMV of refunded orders"
// Same metric but only on refunded orders
order_items 
| sum(order_items.quantity * products.price)
| where(orders.status != 'refunded')
```

### Metrics with window functions
```js title="Cumulative Sum of GMV"
// orders.value = order_items | sum(order_items.quantity * products.price)
sum(orders.value) | running_total()
```

```js title="Running Percentage of Asia GMV over global GMV"
(sum(orders.value) | running_total() | where(continents.name == 'Asia')) / (sum(orders.value) | running_total())
```

### Metrics with multiple aggregation levels
```js title="Average GMV per Customer"
orders | group(users.id) | select(sum(orders.value)) | avg()
```
