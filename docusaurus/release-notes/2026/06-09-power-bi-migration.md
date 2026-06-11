---
slug: power-bi-migration
title: "🔄 Migrate from Power BI to Holistics"
sidebar_label: "🔄 Power BI Migration"
description: "Map every Power BI concept to its Holistics equivalent and migrate your whole project in a single command."
date: 2026-06-09
tags: [new-feature]
---

<VideoPlayer src="https://media.holistics.io/3e7167e8-power-bi-migration-video.mp4" width="100%" />

**Power BI to Holistics migration** is now available. Holistics maps every core Power BI concept to its Holistics equivalent, and a new migration skill applies that mapping for you in a single command.

Here's how the concepts line up:

- **Semantic models → datasets**, with table relationships carried over (including role-playing relationships)
- **DAX measures → AQL metrics**
- **Reports → Canvas Dashboards**, filters and visuals included

Previously, switching from Power BI meant rebuilding all of that by hand, which is weeks of work that kept teams from making the move. Now you drop your `.pbip` export next to a Holistics project and run one command. The skill writes the models, translates the metrics, rebuilds the dashboards, validates parity against your original Power BI values, and syncs to Cloud. Weeks become hours.

Learn more: [Migrating to Holistics from Power BI](/docs/from-others/power-bi/migrating-to-holistics)
