---
title: 'Metrics By Examples'
---

### Simple aggregation
Simple aggregation works by taking a table and an expression to evaluate over each row of that table.

```jsx
products | sum(products.price * products.discount)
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
```

### Metrics with window functions


### Metrics with multiple aggregation levels