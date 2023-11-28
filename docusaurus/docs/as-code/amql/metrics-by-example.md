---
title: 'Metrics By Examples'
---

### Simple aggregation
Simple aggregation works by taking a table and an expression to evaluate over each row of that table.

**Total Price of all Products after Discount**
```jsx
// `products` source table expression can be o  omitted
products | sum(products.price * products.discount)
```

**Average Ordered Quantity of Order Items**
```jsx
order_items | avg(order_items.quantity)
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


### Metrics with multiple aggregation levels