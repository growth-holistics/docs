---
title: "Implement a metric store"
description: "This document describes how to use AML Extend to implement a metric store"
sidebar_label: "Implement a metric store"
---

When you define metrics in separate datasets, you may not remember whether a metric already exists and end up re-building it to answer a new business question. 

To avoid that situation, you can use [AML Extend](/as-code/aml/extend) to define metrics in a central place and and extend datasets to take on these metrics.

```tsx
// In metrics.aml
// Define a Partial Type of Dataset which contains a group of metrics
// highlight-next-line
PartialDataset revenue_metrics {
	metric gmv { ... }
	metric mrr { ... }
	metric arr { ... }
}

// In company.dataset.aml
// highlight-next-line
Dataset company_with_revenue = company.extend(revenue_metrics)

// In store.dataset.aml
// highlight-next-line
Dataset store_with_revenue = store.extend(revenue_metrics)
```

A [Partial Type](/as-code/aml/extend#reuse-extended-logic-with-aml-partials) is useful for defining a group of properties to be re-used in multiple extensions.

Initializing an object with `PartialDataset	` type allows you to specify a subset of properties in a dataset, whereas normally you'd have to specify all properties (`label`, `data_source_name`, etc).

Simialarly, you can also initialize an object with `PartialModel` to declare a group of dimensions which can be re-used in multiple extensions.
