---
slug: filter-auto-apply
title: "⚡ Filter auto-apply"
sidebar_label: "⚡ Filter Auto-apply"
description: "Coming soon: enable auto-apply to re-run your dashboard automatically whenever a filter or control value changes — no Apply button required."
date: 2026-04-29
tags: [new-feature]
---

<VideoPlayer src="https://media.holistics.io/7403e878-filter-auto-apply.mp4" />

**Filter Auto-apply** is coming to Dashboard preferences. When enabled, your dashboard will re-run automatically whenever a filter or control value changes — no Apply button required.

Today, every filter change requires a manual Apply click to update the dashboard. This is easy to miss, especially for non-technical viewers who expect the dashboard to respond immediately. With auto-apply, you can remove that friction for dashboards where it makes sense.

## How it will work

1. Go to **Dashboard preferences** > **General**
2. Check **Auto-apply filters and controls**, then save
3. Publish your changes (Development mode) or reload the page (Reporting mode)

**Note:** Auto-apply triggers a query on every filter change. For dashboards with many charts or intensive queries, keep manual Apply to avoid unnecessary query costs.

Learn more: [Enable filter auto-apply](/docs/dashboards/settings#enable-filter-auto-apply)
