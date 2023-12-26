---
title: 'Metrics By Examples'
---

### Simple aggregation
Simple aggregation works by taking a table and an expression to evaluate over each row of that table.

*Total Price of all Products after Discount*
```jsx
// `products` source table expression can be o  omitted
products | sum(products.price * products.discount)
```

*Average Ordered Quantity of Order Items*
```jsx
order_items | avg(order_items.quantity)
```

*Average Ordered Quantity of Order Items over the Last 3 Months*
```jsx
order_items | avg(order_items.quantity) | where(order_items.created_at matches @(last 3 months))
```

### Aggregation with scalar functions
```jsx
sum(products.price) / count(products.id)

products | sum(products.price * 2)
```

### Metrics that require joins

```jsx
order_items | select(order_items.quantity * products.price) | sum()

// or more succinctly
order_items | sum(order_items.quantity * products.price)

// Same metric but only on refunded orders
order_items 
| sum(order_items.quantity * products.price)
| where(orders.status != 'refunded')
```

### Metrics with window functions
```jsx
// Cumulative sum 
sum(orders.value) | running_total()

// Aggregation with window function
(sum(orders.value) | running_total() | where(continents.name == 'Asia')) / (sum(orders.value) | running_total())
```

### Metrics with multiple aggregation levels
```jsx
// Average order value per customer 
orders | group(users.id) | sum(orders.value) | avg()
```