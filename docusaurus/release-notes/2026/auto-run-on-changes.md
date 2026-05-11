---
slug: auto-run-on-changes
title: "⚡ Auto-run on changes"
sidebar_label: "Auto-run on changes"
description: "Coming soon: enable Auto-run on changes to re-run your dashboard automatically whenever a filter, control, or source visualization changes — no Apply button required."
date: 2026-04-29
tags: [new-feature]
---

<VideoPlayer src="https://media.holistics.io/ccb57e40-auto-run-on-changes.mp4" />

**Auto-run on changes** is coming to Dashboard preferences. When enabled, your dashboard will re-run automatically whenever a filter, control, or source visualization changes — no Apply button required.

Today, every filter change requires a manual Apply click to update the dashboard. This is easy to miss, especially for non-technical viewers who expect the dashboard to respond immediately. With auto-run on changes, you can remove that friction for dashboards where it makes sense.

## How it will work

1. Go to **Dashboard preferences** > **General**
2. Toggle **Auto-run on changes**, then save
3. Publish your changes (Development mode) or reload the page (Reporting mode)

> **Note:** Auto-run on changes triggers a query on every filter, control, or source visualization change. For dashboards with many charts or intensive queries, keep manual Apply to avoid unnecessary query costs.
