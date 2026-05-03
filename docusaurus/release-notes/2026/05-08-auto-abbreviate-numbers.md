---
slug: auto-abbreviate-numbers
title: "🔢 Auto-abbreviate numbers (K/M/B)"
description: "A new Auto option that automatically selects the right abbreviation unit (K, M, or B) per value based on its magnitude."
date: 2026-05-08
tags: [new-feature, enhancement]
draft: true
---

<img alt="Auto-abbreviate number to compact unit" title="Auto-abbreviate numbers (K/M/B)" src="https://media.holistics.io/f8cf5175-Thumbnail-auto-abbreviate-number-to-a-compact-unit.png" />

**Auto-abbreviation** is now available for **Number (Normal and Currency)** fields. Holistics helps to pick the right unit (K, M, or B) based on the value's magnitude - no more `0.00M` or `1,000K`.

## What's new

A new `Auto` option in the abbreviation picker alongside `None / K / M / B`. You can configure this in:
 - The field format settings (data model or dataset) to propagate to downstream charts
 - Or directly in the visualization settings to keep this in the chart only

## Learn more

- [Set up number format](/docs/data-format#custom-formatting) - configure via the GUI
- [Number format in AML](/as-code/number-format#abbreviation-optional) - as-code syntax reference
