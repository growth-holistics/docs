---
slug: upcoming-prevent-invalid-metric-breakdown
date: 2026-02-04
title: "🛡️ [Upcoming] Prevent invalid metric breakdowns in multi-fact schemas"
description: "Control which dimensions can be used with each metric using filter_direction, preventing silent data correctness issues in complex models."
sidebar_label: "🛡️ [Upcoming] Prevent Invalid Metric Breakdowns"
tags: [enhancement]
---

In complex data models, users can create metric breakdowns that are **technically valid but analytically wrong**. 

These queries run successfully and return plausible numbers, but the results are meaningless. This silent failure undermines trust and hurts self-service.

Now you can **control which dimensions can be used with each metric** using the `filter_direction` property on relationships.

<VideoPlayer src="https://media.holistics.io/1fae9f3a-controlling-dimensions-with-metric-with-sub.mp4" title="Video explaining how to prevent invalid metric breakdowns using filter_direction" />

## Why this matters

- **Prevents silent data correctness issues** before they reach end users
- **Turns semantic correctness into a default behavior**, not a best practice
- **Keeps self-service powerful and safe**, even in multi-fact (galaxy) schemas
- **Reduces the need for manual user education** or tribal knowledge

## 📚 Learn more

- [Controlling which dimensions can be used with a metric](/docs/modeling/modeling-patterns/control-dimensions-for-metric): Detailed walkthrough with examples
- [Controlling filter and grouping paths](/docs/filter-direction): Reference documentation for `filter_direction`
