---
title: "Role-playing dimensions"
description: "This document describes how to use AML Extend to implement role-playing dimesnionu use case"
sidebar_label: "Role-playing dimensions"
---

[AML Extend](https://docs.holistics.io/as-code/aml/extend) enables you to implement role-playing dimensions in a concise way without duplication.

Let’s say that you have an Order model that contains information about when an order is first created and delivered. You want to enable users to analyze how many orders are created or received on a given date.

![AML Extend Diagram](https://cdn.holistics.io/docs/aml/aml_extend_diagram.png)

With AML Extend, you can define just one Date model, extend it into different models and use them in your dataset.

You can use AML Extend in the following way:

```tsx
Model date {
  label: 'Dates'
  // Details of this dimension are omitted for brevity
  dimension date {}
}

// highlight-next-line
Model createdDate = date.extend({
	label: "Created Date"
	dimension date { label: "Created at" }
})

// highlight-next-line
Model receivedDate = date.extend({
	label: "Received Date"
	dimension date { label: "Received at" }
})

Dataset ecommerce {
  models: [orders, createdDate, receivedDate]
  relationships: [
    relationship(orders.created_date > createdDate.date, true) ,
    relationship(orders.received_date > receivedDate.date, true) ,
  ]
}

```

The dataset exploration will look like this:

![Exploring with AML Extend](https://cdn.holistics.io/docs/aml/aml_extend.png)
