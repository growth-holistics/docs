---
slug: 2026-02-prevent-invalid-metric-breakdown
date: 2026-02-04
title: "🛡️ Prevent invalid metric breakdowns in multi-fact schemas"
description: "Control which dimensions can be used with each metric using filter_direction, preventing silent data correctness issues in complex models."
sidebar_label: "🛡️ Prevent invalid metric breakdowns"
---

In complex data models, users can create metric breakdowns that are **technically valid but analytically wrong**. 

These queries run successfully and return plausible numbers, but the results are meaningless. This silent failure undermines trust and hurts self-service.

Now you can **control which dimensions can be used with each metric** using the `filter_direction` property on relationships.

<figure class='video-container'>
    <iframe width="560" height="315" src="https://www.youtube.com/embed/-aNOCHtAD1U?si=Nt3FcAtbMWZ3c3d" title="Video explaining how to prevent invalid metric breakdowns using filter_direction" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</figure>

## Why this matters

- **Prevents silent data correctness issues** before they reach end users
- **Turns semantic correctness into a default behavior**, not a best practice
- **Keeps self-service powerful and safe**, even in multi-fact (galaxy) schemas
- **Reduces the need for manual user education** or tribal knowledge

## 📚 Learn more

- [Controlling which dimensions can be used with a metric](/docs/modeling/modeling-patterns/control-dimensions-for-metric): Detailed walkthrough with examples
- [Controlling filter and grouping paths](/docs/filter-direction): Reference documentation for `filter_direction`
