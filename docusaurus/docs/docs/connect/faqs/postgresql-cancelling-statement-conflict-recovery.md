---
title: 'PostgreSQL: Error with canceling statement due to conflict with recovery'
description: "This PostgreSQL error shows up when a report queries a read replica and the standby cancels the statement; here is what causes it and how to resolve it."
---

## Question

PostgreSQL data source, I get this error when running a report

```
ERROR: canceling statement due to conflict with recovery
DETAIL: User query might have needed to see row versions that must be removed.
```

## Answer


[Refer to this thread on our Community forum](https://www.holistics.io/community/t/report-sometimes-return-error-canceling-statement-due-to-conflict-with-recovery/22)

