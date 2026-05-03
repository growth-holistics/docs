---
slug: auto-abbreviate-numbers
title: "🔢 Auto-abbreviate numbers (K/M/B)"
sidebar_label: "Auto-Abbreviate Numbers (K/M/B)"
description: "A new Auto option that automatically selects the right abbreviation unit (K, M, or B) per value based on its magnitude."
date: 2026-05-08
tags: [new-feature, enhancement]
draft: true
---

<img alt="Auto-abbreviate number to compact unit" title="Auto-abbreviate numbers (K/M/B)" src="https://media.holistics.io/f8cf5175-Thumbnail-auto-abbreviate-number-to-a-compact-unit.png" />

**Auto-abbreviation** is now available for **Number (Normal and Currency)** fields. Holistics helps you pick the right unit (K, M, or B) based on the value's magnitude - no more `0.00M` or `1,000K`.

## What's new

A new `Auto` option is now available in the abbreviation picker alongside `None / K / M / B`. You can configure this in:
 - The field format settings (data model or dataset) to propagate the format to downstream charts.
 - The visualization settings to apply the format to a specific chart only.

## Learn more

- [Set up number format](/docs/data-format#custom-formatting) - configure via the GUI
- [Number format in AML](/as-code/number-format#abbreviation-optional) - as-code syntax reference
