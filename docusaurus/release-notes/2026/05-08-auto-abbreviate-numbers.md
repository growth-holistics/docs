---
slug: auto-abbreviate-numbers
title: "🔢 Auto-abbreviate numbers (K/M/B)"
sidebar_label: "🔢 Auto-abbreviate Numbers (K/M/B)"
description: "A new Auto option that automatically selects the right abbreviation unit (K, M, or B) per value based on its magnitude."
date: 2026-05-11
tags: [new-feature, enhancement]
---

<img alt="Auto-abbreviate number to compact unit" title="Auto-abbreviate numbers (K/M/B)" src="https://media.holistics.io/f8cf5175-Thumbnail-auto-abbreviate-number-to-a-compact-unit.png" />

**Auto-abbreviation** is going to be available for **Number (Normal and Currency)** fields. Holistics helps you pick the right unit (K, M, or B) based on the value's magnitude - no more `0.00M` or `1,000K`.

## What's new

A new `Auto` option will be available in the abbreviation picker alongside `None / K / M / B`. After configured, the system picks the abbreviated unit based on each value's magnitude:
  - Under 1,000: shown as-is (e.g., 800)                                                   
  - 1K - 999K: abbreviated as K (e.g., 250K)
  - 1M - 999M: abbreviated as M (e.g., 12M)                                                
  - 1B+: abbreviated as B (e.g., 1.2B)

## Learn more

- [Number format in GUI](/docs/data-format#custom-formatting) - configure via the GUI
- [Number format in AML](/as-code/number-format#abbreviation-optional) - as-code syntax reference
