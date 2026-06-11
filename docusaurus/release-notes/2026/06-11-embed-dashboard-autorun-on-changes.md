---
slug: embed-dashboard-autorun-on-changes
title: "⚡ Auto-run on changes for embedded dashboards"
sidebar_label: "⚡ Embed: Auto-run on Changes"
description: "Control whether embedded dashboards re-run automatically on filter changes using a new JWT payload setting."
date: 2026-06-11
roadmap_status: released
tags: [new-feature]
---

Embedded dashboards can now re-run automatically whenever filters or controls change, without clicking the **Apply** button. Use the new `dashboard_autorun_on_changes` setting in your JWT payload to enable this behavior across all dashboards in your embed portal.

## How to enable

Add `dashboard_autorun_on_changes: true` to the `settings` object in your JWT payload:

```javascript
const payload = {
  object_name: 'your_portal',
  object_type: 'EmbedPortal',
  settings: {
    dashboard_autorun_on_changes: true,
  },
  exp: Math.floor(Date.now() / 1000) + 3600,
};
```

This overrides the dashboard's internal [auto-run on changes](/docs/dashboards/settings#auto-run-on-changes) setting. The default is `false` — dashboards continue to require clicking Apply unless you opt in.

> **Note:** Auto-run fires a query on every filter change. For dashboards with many charts or heavy queries, leaving this off avoids unexpected query costs.

Learn more: [Embed Portal Parameters Reference](/embedded/embed-portal/parameters-reference#settings)
