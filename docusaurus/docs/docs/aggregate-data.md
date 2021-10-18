---
title: "Aggregating data"
---

When exploring a dataset, there are three ways to aggregate your data:

- **Using an aggregate function in the UI:** Simply click on a dimension you already dragged in, and select a function from the list. This is mostly used at the initial exploration stage, when you want to understand the shape of your data.
- **Using a Measure from the model:** This is used when your aggregation logic is more complicated than simple counts or sums. The measure's formula is stored at Data Model layer, so it can be shared across multiple reports. For more details, please refer to the [Custom Fields](/docs/custom-dimensions-measures.md) documentation page.
- **Write a Business Calculations:** With this, you can write custom aggregation logic on top of the current exploration result using [Holistics Expression](holistics-expression.md). However, the logic written here will not be available to other reports.
