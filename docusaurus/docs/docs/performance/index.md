---
title: "Performance"
sidebar_label: "Overview"
description: "How report performance works in Holistics, common ways to optimize, and where to start when something's slow."
hide_title: true
---

<Hero
  title="Performance"
  subtitle="Find the bottleneck, pull the right lever, and make slow reports fast." />

Holistics report performance is bound by the slowest of these stages:

1. **Pre-query processing**: parsing, permission checks, query plan
2. **Job queuing**: waiting for an available worker
3. **Query execution**: running on your data warehouse
4. **Result transfer**: moving the result set from your data warehouse to Holistics
5. **Post-query processing**: caching and result assembly
6. **Browser render**: drawing the visualization

For the full breakdown, see [Report Running Mechanism](/docs/performance/report-running-mechanism).

## Common levers

A few high-leverage ways to make things faster, before you go deep into diagnosis.

<CardGrid cols={3}>
  <Card title="Optimize datasets and models" href="/docs/datasets/best-practices#performance-tips" cta="Performance tips">
    Tune the underlying datasets and models to speed up SQL execution, usually the biggest bottleneck.
  </Card>
  <Card title="Reduce data points on a report" href="/docs/data-exploration#filtering-data" cta="Filter your data">
    Fewer rows means faster transfer and rendering. Apply filters, limits, and group small series into "Other".
  </Card>
  <Card title="Reduce widgets in a dashboard" href="/docs/interactions/drill-through" cta="Use drill-through">
    Each widget spawns its own job. Aim for 10 to 15 per dashboard and use drill-through for extra detail.
  </Card>
  <Card title="Use caching wisely" href="/docs/performance/data-caching#cache-duration" cta="Set cache duration">
    Tune cache duration to the freshness and cost trade-off your dashboards need, and persist slow, stable queries.
  </Card>
  <Card title="Pre-aggregate with Aggregate Awareness" href="/docs/aggregate-awareness" cta="Set it up">
    For frequent slices over large fact tables, route queries to pre-aggregated tables transparently.
  </Card>
  <Card title="Enable Holistics Canal" href="/docs/performance/canal-engine" cta="How Canal works">
    Speed up result transfer when results are large or your warehouse sits far from a Holistics region.
  </Card>
  <Card title="Optimize your data warehouse" href="/docs/performance/troubleshooting#diagnose-data-warehouse-issues" cta="Diagnose warehouse issues">
    Queries run on your warehouse, so its processing power and configuration set the ceiling.
  </Card>
</CardGrid>

## Diagnosing problems

- **Symptom-based diagnosis**: [Performance Troubleshooting](/docs/performance/troubleshooting) walks through what each report-loading status means and how to fix it.
- **Slow jobs you can't pin down**: [Report Slow-Running Jobs](/docs/jobs/report-slow-jobs): how to file an actionable support request.

If none of this matches what you're seeing, contact [support@holistics.io](mailto:support@holistics.io) with the URL, the slow status, and a screenshot/recording.

## References

- [Report Running Mechanism](/docs/performance/report-running-mechanism)
- [Data Caching](/docs/performance/data-caching)
- [Canal Engine](/docs/performance/canal-engine)
- [Job Queues and Workers](/docs/jobs/queues-and-workers)
- [Job Controls](/docs/jobs/controls)
- [Aggregate Awareness](/docs/aggregate-awareness)
- [Status Page](https://status.holistics.io/)
