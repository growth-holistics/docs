---
title: 'Introduction'
sidebar_label: "Monitoring Dashboard"
description: This page describes Holistics monitoring tools that can be used to track users' activities on the platform
hide_title: true
---

<Hero
  title="Monitoring"
  subtitle="Track who's doing what, how your dashboards get used, and how your jobs perform." />

With the [Admin](/docs/admin/user-roles#role-permissions-matrix) role, you get a set of built-in tools to monitor operations across your resources: who's active, how dashboards are used, and how jobs run.

:::tip Note
**Enterprise clients** can get more specific and detailed reports on a regular basis. Please contact support@holistics.io for more information.
:::

## Monitoring tools

These dashboards are available out of the box.

<CardGrid cols={2}>
  <Card title="Activity logs" href="/docs/monitoring/activity-logs" cta="View activity logs">
    A realtime audit trail of every operation your users carry out: what they viewed or changed, when, and from which IP address.
  </Card>
  <Card title="Usage monitoring" href="/docs/monitoring/usage-monitoring" cta="Track usage">
    High-level usage metrics that show how your users engage with your dashboards.
  </Card>
  <Card title="Job monitoring" href="/docs/monitoring/job-monitoring" cta="Monitor jobs">
    A record of every job executed against your resources, with timestamps, status, and the user who triggered each one.
  </Card>
  <Card title="Job performance" href="/docs/monitoring/performance-monitoring" badge="Open beta" cta="Analyze performance">
    Analyze how your dashboards perform across the workspace and find areas to optimize.
  </Card>
</CardGrid>

## Data retention period

Refer to the [data retention policy](/docs/security-compliance/data-retention) for how long monitoring data is kept.
