---
title: "Row limits"
sidebar_label: "Row Limits"
description: "Default row limits Holistics applies when viewing and exporting data."
---

To avoid stressing your database and to keep response times reasonable, Holistics imposes the following limits on data viewing and exporting.

## Default limits

- **Viewing & exporting data**: maximum **1 million rows**.
- **[Google Sheet exports](/docs/delivery/google-sheets)**: maximum **15,000 rows** per export.
- **Data modeling preview**: loads the first **100,000 rows**.

## Per-chart row limit

Each chart has its own **Row Limit** setting (under the **Run** button) that further caps the rows returned. If your export is being truncated, increase this value.

## Request a higher limit

These limits aren't fixed — the **15,000-row cap on Google Sheet exports** can be raised on request. See [these instructions](/docs/delivery/google-sheets#how-can-i-export-more-than-15000-rows-on-google-sheet-export) for the request workflow.

For other row-limit increases, contact support@holistics.io.
