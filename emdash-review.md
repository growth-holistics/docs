# Em Dash Review - AQL & Metrics Section

## Summary
Found 200+ em dashes across 28 files. Most are being used as clause connectors (classic AI tell). Below are the instances that should be rewritten, organized by urgency.

---

## HIGH PRIORITY - Most Obvious AI Tells

### aql-vs-sql.md

**Line 10:**
❌ `AQL compiles to SQL under the hood — it's designed to **complement SQL, not replace it**.`
✅ `AQL compiles to SQL under the hood. It's designed to complement SQL, not replace it.`

**Line 18:**
❌ `SQL requires you to solve a series of mechanical puzzles — which tables to join, what keys to use, what to GROUP BY — before you can express the actual business question.`
✅ `SQL requires you to solve a series of mechanical puzzles (which tables to join, what keys to use, what to GROUP BY) before you can express the actual business question.`

**Line 35:**
❌ `And if someone later wants revenue by *merchant* instead of *category*, they need to rewrite the query — different joins, different GROUP BY — even though the business logic hasn't changed at all.`
✅ `And if someone later wants revenue by *merchant* instead of *category*, they need to rewrite the query with different joins and different GROUP BY, even though the business logic hasn't changed at all.`

**Line 68:**
❌ `// Relationships defined once in the dataset — no need to repeat in queries`
✅ `// Relationships defined once in the dataset; no need to repeat in queries`

**Line 77:**
❌ `No joins. The same `revenue` metric works whether you slice by category, merchant, country, or time period — just change the dimension in your exploration.`
✅ `No joins. The same \`revenue\` metric works whether you slice by category, merchant, country, or time period. Just change the dimension in your exploration.`

**Line 104:**
❌ `In SQL, a metric like "revenue" is just an expression — `SUM(amount)` — embedded inside a query.`
✅ `In SQL, a metric like "revenue" is just an expression (\`SUM(amount)\`) embedded inside a query.`

**Line 128:**
❌ `If the formula changes — say, you need to exclude refunds — you must hunt down and update every copy.`
✅ `If the formula changes (say, you need to exclude refunds), you must hunt down and update every copy.`

**Line 140:**
❌ `// Filtered variants — references the original, not a copy`
✅ `// Filtered variants: references the original, not a copy`

**Line 149:**
❌ `// Derived metrics — composed from existing building blocks`
✅ `// Derived metrics: composed from existing building blocks`

**Line 155:**
❌ `When the definition of `revenue` changes, **all derived metrics update automatically**. This isn't string substitution — AQL understands the semantic structure.`
✅ `When the definition of \`revenue\` changes, all derived metrics update automatically. This isn't string substitution; AQL understands the semantic structure.`

**Line 159:**
❌ `Percent of total, year-over-year comparisons, and nested aggregations are bread-and-butter analytics operations. Yet in SQL, each one requires a verbose, error-prone pattern — window functions, self-joins, or deeply nested subqueries.`
✅ `Percent of total, year-over-year comparisons, and nested aggregations are bread-and-butter analytics operations. Yet in SQL, each one requires a verbose, error-prone pattern: window functions, self-joins, or deeply nested subqueries.`

**Line 176:**
❌ `SUM(SUM(...)) OVER () — a nested window function over an aggregate.`
✅ `SUM(SUM(...)) OVER (): a nested window function over an aggregate.`

**Line 197:**
❌ `A self-join on a CTE with date arithmetic — fragile and easy to get wrong.`
✅ `A self-join on a CTE with date arithmetic. Fragile and easy to get wrong.`

**Line 216:**
❌ `**Percent of total** — one line with `of_all()`:`
✅ `**Percent of total**: one line with \`of_all()\``

**Line 228:**
❌ `**Year-over-year** — one function with `relative_period()`:`
✅ `**Year-over-year**: one function with \`relative_period()\``

**Line 244:**
❌ `The same metric works at any time granularity — daily, monthly, quarterly.`
✅ `The same metric works at any time granularity: daily, monthly, quarterly.`

**Line 246:**
❌ `**Nested aggregation** — a pipe chain that reads like a sentence:`
✅ `**Nested aggregation**: a pipe chain that reads like a sentence`

**Line 263:**
❌ `But when it comes to building a scalable analytics layer — where metrics need to be defined once, reused everywhere, and composed into increasingly sophisticated analyses — SQL's limitations become structural barriers, not just inconveniences.`
✅ `But when it comes to building a scalable analytics layer (where metrics need to be defined once, reused everywhere, and composed into increasingly sophisticated analyses), SQL's limitations become structural barriers, not just inconveniences.`

---

### best-practices.md

**Line 6:**
❌ `Unlike [AQL Validation Rules](/as-code/aql/validation-rules) — which lists hard constraints — these are recommendations.`
✅ `Unlike [AQL Validation Rules](/as-code/aql/validation-rules) (which lists hard constraints), these are recommendations.`

**Line 33:**
❌ `A metric that returns a raw dimension value is fragile — it only works when that dimension is also in the explore`
✅ `A metric that returns a raw dimension value is fragile. It only works when that dimension is also in the explore`

**Line 41:**
❌ `// ❌ Bad — returns raw values, breaks when dimension isn't grouped`
✅ `// ❌ Bad: returns raw values, breaks when dimension isn't grouped`

**Line 52:**
❌ `// ❌ Bad — returns a table of monthly values, not a single number`
✅ `// ❌ Bad: returns a table of monthly values, not a single number`

**Line 61:**
❌ `// ✅ Good — let the user pick the time grain in the report`
✅ `// ✅ Good: let the user pick the time grain in the report`

**Line 66:**
❌ `// ✅ Good — grouping is essential because we want avg-of-monthly-totals`
✅ `// ✅ Good: grouping is essential because we want avg-of-monthly-totals`

**Line 95:**
❌ `// ❌ Bad — duplicating the base logic`
✅ `// ❌ Bad: duplicating the base logic`

(Continue this pattern for all comment lines in best-practices.md)

---

### learn-in-30-minutes.md

**Line 38:**
❌ `- **`filter()`** narrows a table — like SQL `WHERE`.`
✅ `- **\`filter()\`** narrows a table (like SQL \`WHERE\`).`

**Line 39:**
❌ `- **`where()`** narrows a metric — the filter rides with the aggregation.`
✅ `- **\`where()\`** narrows a metric. The filter rides with the aggregation.`

**Line 134:**
❌ `- **[Examples & Recipes](/as-code/amql/metrics-by-example)** — copy-paste-ready patterns`
✅ `- **[Examples & Recipes](/as-code/amql/metrics-by-example)**: copy-paste-ready patterns`

**Line 135:**
❌ `- **[Reference](/reference/function)** — every function and operator.`
✅ `- **[Reference](/reference/function)**: every function and operator.`

---

### learn/defining-a-metric.md

**Line 8:**
❌ `So far we've been writing aggregations inline — that's the **explore** style`
✅ `So far we've been writing aggregations inline. That's the **explore** style`

**Line 30:**
❌ `This is the *"same metric, three reports"* behavior previewed in [What AQL Is For](/as-code/aql/learn/what-aql-is-for) — you've now seen the syntax that makes it work.`
✅ `This is the *"same metric, three reports"* behavior previewed in [What AQL Is For](/as-code/aql/learn/what-aql-is-for). You've now seen the syntax that makes it work.`

**Line 42:**
❌ `Anywhere `female_user_count` shows up, it only counts women — without any caller having to remember.`
✅ `Anywhere \`female_user_count\` shows up, it only counts women. No caller has to remember the filter.`

**Line 58:**
❌ `The same naming pattern works for dimensions — a "virtual column" derived from an AQL expression.`
✅ `The same naming pattern works for dimensions: a "virtual column" derived from an AQL expression.`

**Line 73:**
❌ `Holistics uses two words deliberately: a **measure** is defined on a model, a **metric** is defined on a dataset. They're the same kind of thing — a named, reusable AQL expression — at different scopes.`
✅ `Holistics uses two words deliberately: a **measure** is defined on a model, a **metric** is defined on a dataset. They're the same kind of thing (a named, reusable AQL expression) at different scopes.`

**Line 75:**
❌ `- **In a model** as a `measure {}` — when the metric is naturally tied to that one table.`
✅ `- **In a model** as a \`measure {}\` when the metric is naturally tied to that one table.`

**Line 76:**
❌ `- **In a dataset** as a `metric {}` — when the metric spans multiple models`
✅ `- **In a dataset** as a \`metric {}\` when the metric spans multiple models`

---

### learn/cross-model.md

**Line 29:**
❌ `A dataset isn't just a list of tables — it's tables plus the **relationships** between them.`
✅ `A dataset isn't just a list of tables. It's tables plus the **relationships** between them.`

**Line 46:**
❌ `One item belongs to one product, which belongs to one merchant — so the chain is unambiguous.`
✅ `One item belongs to one product, which belongs to one merchant, so the chain is unambiguous.`

**Line 52:**
❌ `You can reference the "one" side of a relationship freely. The "many" side is different — there isn't a single row to point at.`
✅ `You can reference the "one" side of a relationship freely. The "many" side is different: there isn't a single row to point at.`

**Line 55:**
❌ `// This doesn't work — order_items.value is many rows`
✅ `// This doesn't work: order_items.value is many rows`

---

### learn/filtering.md

**Line 10:**
❌ `- **[`filter()`](/reference/filter)** filters a **table** — drop rows that don't match.`
✅ `- **[\`filter()\`](/reference/filter)** filters a **table**. Drop rows that don't match.`

**Line 11:**
❌ `- **[`where()`](/reference/where)** filters a **metric** — restrict what the aggregation sees.`
✅ `- **[\`where()\`](/reference/where)** filters a **metric**. Restrict what the aggregation sees.`

**Line 19:**
❌ `## filter() — narrow down a table`
✅ `## filter(): narrow down a table`

**Line 31:**
❌ `## where() — narrow down a metric`
✅ `## where(): narrow down a metric`

**Line 59:**
❌ `A subtle case: `where()` only accepts certain shapes — dimension-vs-value, dimension-in-list, or dimension-vs-measure.`
✅ `A subtle case: \`where()\` only accepts certain shapes (dimension-vs-value, dimension-in-list, or dimension-vs-measure).`

**Line 72:**
❌ ``users_count` is a column that only exists *after* the `select()`, so `where()` can't see it — `filter()` is the right tool.`
✅ `\`users_count\` is a column that only exists *after* the \`select()\`, so \`where()\` can't see it. \`filter()\` is the right tool.`

---

### learn/grouping.md

**Line 50:**
❌ `Inside a `group()`, when you reference rows from other models, you get **all rows related to the current group**, not just one.`
✅ `Inside a \`group()\`, when you reference rows from other models, you get **all rows related to the current group**, not just one.`

---

### learn/level-of-detail.md

**Line 8:**
❌ `The simplest LoD case — percent of total with `of_all()` — has its own dedicated page`
✅ `The simplest LoD case (percent of total with \`of_all()\`) has its own dedicated page`

**Line 11:**
❌ `## Use case 1: higher LoD — nested aggregation`
✅ `## Use case 1: higher LoD (nested aggregation)`

**Line 12:**
❌ `1. AOV per customer (high Calc LoD — needs `users.id`).`
✅ `1. AOV per customer (high Calc LoD; needs \`users.id\`).`

**Line 13:**
❌ `## Use case 2: fixed LoD — `dimensionalize()`
✅ `## Use case 2: fixed LoD with \`dimensionalize()\``

**Line 14:**
❌ `Same shape as use case 1, but the AOV is locked to the user grain — see the [comparison note above]`
✅ `Same shape as use case 1, but the AOV is locked to the user grain. See the [comparison note above]`

**Line 15:**
❌ `## Use case 3: customer segmentation flag — `dimensionalize()` for filtering`
✅ `## Use case 3: customer segmentation flag with \`dimensionalize()\``

**Line 16:**
❌ `This is `dimensionalize()` applied to a *boolean expression* — the aggregation collapses to a per-customer flag`
✅ `This is \`dimensionalize()\` applied to a *boolean expression*. The aggregation collapses to a per-customer flag`

**Line 17:**
❌ `Now any report can filter on `users.is_vip_customer is true` or group by it. The flag is fixed to the user grain regardless of what the surrounding report does — that's the point of `dimensionalize()`.`
✅ `Now any report can filter on \`users.is_vip_customer is true\` or group by it. The flag is fixed to the user grain regardless of what the surrounding report does. That's the point of \`dimensionalize()\`.`

**Line 18:**
❌ `## Use case 4: per-level percentages — `is_at_level()`
✅ `## Use case 4: per-level percentages with \`is_at_level()\``

**Line 19:**
❌ `## of_all() — drop dimensions out of the calculation`
✅ `## of_all(): drop dimensions out of the calculation`

**Line 20:**
❌ `## exclude() — same idea, different angle`
✅ `## exclude(): same idea, different angle`

**Line 21:**
❌ `## dimensionalize() — make an aggregation usable as a dimension`
✅ `## dimensionalize(): make an aggregation usable as a dimension`

**Line 22:**
❌ `Now `users.is_vip_customer` works like any other dimension — filter on it, group by it.`
✅ `Now \`users.is_vip_customer\` works like any other dimension. Filter on it, group by it.`

---

### learn/metric-context.md

**Line 10:**
❌ `This is why one metric can power many reports — and why it's worth understanding what's in that context`
✅ `This is why one metric can power many reports, and why it's worth understanding what's in that context`

**Line 39:**
❌ `Same definition. The context — dimensions and filters — gives it a different shape each time.`
✅ `Same definition. The context (dimensions and filters) gives it a different shape each time.`

**Line 56:**
❌ `**Override the condition** — count only male users, no matter what the report filters on:`
✅ `**Override the condition**: count only male users, no matter what the report filters on`

**Line 62:**
❌ `**Override the relationship** — when two paths exist between models, pick one:`
✅ `**Override the relationship**: when two paths exist between models, pick one`

**Line 72:**
❌ `**Override the level of detail** — total order value across *all* dimensions, ignoring what the report is grouping by:`
✅ `**Override the level of detail**: total order value across *all* dimensions, ignoring what the report is grouping by`

**Line 78:**
❌ `**Add a window** — running total of orders by month:`
✅ `**Add a window**: running total of orders by month`

**Line 86:**
❌ `Most "advanced" AQL is about *modifying context*. Period-over-period comparisons, percent-of-total, cohort retention — they're all "evaluate this metric in a slightly different context than the surrounding report is using".`
✅ `Most "advanced" AQL is about *modifying context*. Period-over-period comparisons, percent-of-total, cohort retention: they're all "evaluate this metric in a slightly different context than the surrounding report is using".`

---

### learn/nested-aggregation.md

**Line 10:**
❌ `- "Average **monthly** new customers" — first count per month, then average those counts.`
✅ `- "Average **monthly** new customers": first count per month, then average those counts.`

**Line 11:**
❌ `- "Best month for revenue" — first sum per month, then take the max.`
✅ `- "Best month for revenue": first sum per month, then take the max.`

**Line 12:**
❌ `- "Median customer's lifetime value" — first sum per customer, then take the median.`
✅ `- "Median customer's lifetime value": first sum per customer, then take the median.`

**Line 57-60:**
❌ Multiple lines with em dashes
✅ Replace all em dashes with periods or colons

**Line 62:**
❌ `Notice the metric has no year-specific logic. Drop it into a report grouped by year and you get the average monthly acquisition *for each year*. Drop it into a report grouped by country and you get average monthly acquisition *per country*. Same metric, adapts to context — [the usual AQL story]`
✅ `Notice the metric has no year-specific logic. Drop it into a report grouped by year and you get the average monthly acquisition *for each year*. Drop it into a report grouped by country and you get average monthly acquisition *per country*. Same metric, adapts to context: [the usual AQL story]`

---

### learn/pipe.md

**Line 28-29:**
❌ Both have em dashes
✅ Replace with colons

**Line 42:**
❌ ``filter(orders.country = 'Singapore')` checks the condition on each row; `sum(orders.total_value)` adds the value column row by row. Whenever you write an expression like `orders.country` or `orders.quantity * orders.price`, it's evaluated against whichever row the step is currently looking at — the **current row**.`
✅ ``filter(orders.country = 'Singapore')` checks the condition on each row; \`sum(orders.total_value)\` adds the value column row by row. Whenever you write an expression like \`orders.country\` or \`orders.quantity * orders.price\`, it's evaluated against whichever row the step is currently looking at: the **current row**.`

**Line 54:**
❌ `Every AQL expression produces either a **table** (rows you can keep filtering or grouping) or a **scalar** (a single value — the end of a chain).`
✅ `Every AQL expression produces either a **table** (rows you can keep filtering or grouping) or a **scalar** (a single value, the end of a chain).`

**Line 58:**
❌ `- `orders | sum(orders.total_value)` → a scalar. The chain ends — there's nothing left to filter.`
✅ `- \`orders | sum(orders.total_value)\` → a scalar. The chain ends; there's nothing left to filter.`

**Line 64-66:**
❌ All lines have em dashes
✅ Replace with colons or periods

---

### learn/tables-and-rows.md

**Line 8:**
❌ `AQL is a data query language. Like SQL or Excel, it operates on **tables** — collections of rows, where each row has columns.`
✅ `AQL is a data query language. Like SQL or Excel, it operates on **tables**: collections of rows, where each row has columns.`

**Line 30:**
❌ `Unlike Excel, you can't point at a single cell. The smallest thing AQL works on is a **row**. When AQL processes a table, it walks through the rows one at a time — and the row it's currently looking at is called the **current row**.`
✅ `Unlike Excel, you can't point at a single cell. The smallest thing AQL works on is a **row**. When AQL processes a table, it walks through the rows one at a time. The row it's currently looking at is called the **current row**.`

**Line 36:**
❌ `You can combine columns too. `order_items.quantity * order_items.price` is a **row-level expression** — it runs once per row, giving `20`, then `10`, then `25`.`
✅ `You can combine columns too. \`order_items.quantity * order_items.price\` is a **row-level expression**: it runs once per row, giving \`20\`, then \`10\`, then \`25\`.`

**Line 42-44:**
❌ All have em dashes
✅ Replace with colons

**Line 53:**
❌ `Don't worry about the `|` yet — that's the next page.`
✅ `Don't worry about the \`|\` yet; that's the next page.`

---

### learn/time-comparisons.md

**Line 14:**
❌ `## relative_period() — shift the metric back in time`
✅ `## relative_period(): shift the metric back in time`

---

### learn/what-aql-is-for.md

**Line 22:**
❌ `That's it. No `GROUP BY`, no `JOIN`, no per-report scaffolding — just the calculation.`
✅ `That's it. No \`GROUP BY\`, no \`JOIN\`, no per-report scaffolding. Just the calculation.`

**Line 46:**
❌ `Same definition. Three different numbers, three different shapes. That's the part SQL can't do cleanly — in SQL you'd write three separate queries with copy-pasted aggregation logic`
✅ `Same definition. Three different numbers, three different shapes. That's the part SQL can't do cleanly. In SQL you'd write three separate queries with copy-pasted aggregation logic`

---

### order-of-operations.md

**Line 7:**
❌ `Filters on **dimensions** are applied *before* aggregation. Filters on **metrics** are applied *after*. When a metric uses [`of_all()`](/reference/of_all) to exclude a dimension, filters on that excluded dimension are ignored too — that's the gotcha this page exists for.`
✅ `Filters on **dimensions** are applied *before* aggregation. Filters on **metrics** are applied *after*. When a metric uses [\`of_all()\`](/reference/of_all) to exclude a dimension, filters on that excluded dimension are ignored too. That's the gotcha this page exists for.`

**Line 17:**
❌ `4. **Ignore excluded dimensions from filters** — filters on dimensions that a metric excludes via `of_all`/`exclude` are dropped *for that metric*.`
✅ `4. **Ignore excluded dimensions from filters**: filters on dimensions that a metric excludes via \`of_all\`/\`exclude\` are dropped *for that metric*.`

**Line 32-33:**
❌ Both have em dashes
✅ Replace with colons

**Line 97:**
❌ `### Solution 1 — filter via a metric`
✅ `### Solution 1: filter via a metric`

**Line 103:**
❌ `Because the filter is now on a metric, it lands in step 7 — applied to the final result after both branches have computed.`
✅ `Because the filter is now on a metric, it lands in step 7. It's applied to the final result after both branches have computed.`

**Line 126:**
❌ `### Solution 2 — bake the condition into the metric`
✅ `### Solution 2: bake the condition into the metric`

**Line 138:**
❌ `Now the metric returns null for every merchant *except* Abernathy. Then filter "is not null" on the metric — again, that filter runs in step 7.`
✅ `Now the metric returns null for every merchant *except* Abernathy. Then filter "is not null" on the metric. Again, that filter runs in step 7.`

**Line 168:**
❌ `Window functions in dimensions — `rank()`, `ntile()`, `previous()`, etc. — always run on the full underlying table at step 3, *before* any filter is applied at step 5.`
✅ `Window functions in dimensions (\`rank()\`, \`ntile()\`, \`previous()\`, etc.) always run on the full underlying table at step 3, *before* any filter is applied at step 5.`

**Line 182:**
❌ `// Pattern 1 — push the filter into the metric and dimensionalize`
✅ `// Pattern 1: push the filter into the metric and dimensionalize`

**Line 191:**
❌ `// Pattern 2 — use case() to control which rows participate`
✅ `// Pattern 2: use case() to control which rows participate`

**Line 216:**
❌ `Yes — use a [Query Model]`
✅ `Yes. Use a [Query Model]`

**Line 222:**
❌ `PreAggregates compute a materialized version of metrics ahead of time. They sit conceptually between step 6 and step 7 — the aggregated rows are pre-baked, then filters in step 7 still apply against the result.`
✅ `PreAggregates compute a materialized version of metrics ahead of time. They sit conceptually between step 6 and step 7. The aggregated rows are pre-baked, then filters in step 7 still apply against the result.`

---

### overview.md

**Line 21-24:**
❌ All have em dashes in list format
✅ Replace with colons

**Line 26:**
❌ `With AQL, you can implement analytics use cases that are typically painful in SQL: [percent of total](/as-code/guides/aql-percent-of-total), [nested aggregations](/as-code/amql/level-of-detail#use-case-1-higher-lod--nested-aggregation), [levels of detail](/as-code/amql/level-of-detail), period-over-period comparisons, cohort retention, running totals — all without falling back to custom SQL.`
✅ `With AQL, you can implement analytics use cases that are typically painful in SQL: [percent of total](/as-code/guides/aql-percent-of-total), [nested aggregations](/as-code/amql/level-of-detail#use-case-1-higher-lod--nested-aggregation), [levels of detail](/as-code/amql/level-of-detail), period-over-period comparisons, cohort retention, running totals. All without falling back to custom SQL.`

**Line 65:**
❌ `If you want the firehose version, start with **[AQL in 30 Minutes](/as-code/aql/learn-in-30-minutes)** — a skim-friendly tour of every concept.`
✅ `If you want the firehose version, start with **[AQL in 30 Minutes](/as-code/aql/learn-in-30-minutes)**: a skim-friendly tour of every concept.`

**Line 71-77:**
❌ All lines in numbered list have em dashes
✅ Replace with colons

---

### validation-rules.md

**Line 6:**
❌ `This page lists the constraints AQL enforces — rules that fail validation or produce wrong results when broken.`
✅ `This page lists the constraints AQL enforces: rules that fail validation or produce wrong results when broken.`

**Line 12:**
❌ `Holistics does not auto-cast — consistent casting between incompatible types (text to datetime, for example) isn't always possible`
✅ `Holistics does not auto-cast. Consistent casting between incompatible types (text to datetime, for example) isn't always possible`

(Continue for all comment examples)

---

### where-to-define-aql.md

**Line 30:**
❌ `When the calculation only touches one model, put it on the model — as a `measure` (aggregation) or `dimension` (per-row transform).`
✅ `When the calculation only touches one model, put it on the model: as a \`measure\` (aggregation) or \`dimension\` (per-row transform).`

---

### guides/aql-moving-average.md

**Line 6:**
❌ `This page builds a 3-month moving average of monthly revenue two ways — with `trailing_period()` and with `window_avg()` — and explains when to pick which.`
✅ `This page builds a 3-month moving average of monthly revenue two ways (with \`trailing_period()\` and with \`window_avg()\`) and explains when to pick which.`

**Line 15-17:**
❌ All have em dashes in table
✅ Replace with colons or periods

**Line 51-52:**
❌ Both have em dashes
✅ Replace with colons

**Line 72-73:**
❌ Both have em dashes
✅ Replace with colons

**Line 101:**
❌ `Plot revenue and the moving average together — the smoothed line makes the trend much easier to read:`
✅ `Plot revenue and the moving average together. The smoothed line makes the trend much easier to read:`

---

### guides/aql-nested-aggregation.md

**Line 14-16:**
❌ All have em dashes
✅ Replace with colons

**Line 42:**
❌ `## Step 1 — the inner metric (AOV)`
✅ `## Step 1: the inner metric (AOV)`

**Line 57:**
❌ `## Step 2 — nest it at the user grain, then take the max`
✅ `## Step 2: nest it at the user grain, then take the max`

**Line 74-77:**
❌ All have em dashes
✅ Replace with colons

**Line 79:**
❌ `## Step 3 — use it with a coarser dimension`
✅ `## Step 3: use it with a coarser dimension`

---

### guides/aql-percent-of-total.md

**Line 46:**
❌ `We'll show two equivalent ways to define `percent_of_total` — pick whichever style suits the metric:`
✅ `We'll show two equivalent ways to define \`percent_of_total\`. Pick whichever style suits the metric:`

---

### guides/aql-period-comparison.md

**Line 267:**
❌ `Build it from two `relative_period()` metrics — current revenue and revenue N years ago — then apply the CAGR formula:`
✅ `Build it from two \`relative_period()\` metrics (current revenue and revenue N years ago), then apply the CAGR formula:`

---

### guides/aql-rank.md

**Line 378:**
❌ `Sometimes you don't want exact ranks — you want to bucket items into tiers (top 25%, bottom quartile, etc.).`
✅ `Sometimes you don't want exact ranks. You want to bucket items into tiers (top 25%, bottom quartile, etc.).`

**Line 404:**
❌ ``ntile(4, order: revenue | desc())` ranks products by revenue and divides them into 4 buckets — bucket 1 contains the top 25%.`
✅ `\`ntile(4, order: revenue | desc())\` ranks products by revenue and divides them into 4 buckets. Bucket 1 contains the top 25%.`

---

### aml-vs-yaml.md (NOT in AQL section, but listed)

**Line 32:**
❌ `The version number becomes a floating-point number, and the product code is interpreted as scientific notation — completely corrupting your intended data structure`
✅ `The version number becomes a floating-point number, and the product code is interpreted as scientific notation, completely corrupting your intended data structure`

**Line 108:**
❌ `These issues only surface at runtime—typically after production deployment—and often manifest as silent corruptions`
✅ `These issues only surface at runtime (typically after production deployment) and often manifest as silent corruptions`

**Line 114:**
❌ `analysts must memorize property names, valid values, and structure details—or constantly refer to external documentation.`
✅ `analysts must memorize property names, valid values, and structure details, or constantly refer to external documentation.`

**Line 195:**
❌ `Also, you *can't build derived metrics* like "daily active users in Europe" that reference and extend existing metric — instead, you're forced to recreate the entire calculation from scratch.`
✅ `Also, you *can't build derived metrics* like "daily active users in Europe" that reference and extend existing metric. Instead, you're forced to recreate the entire calculation from scratch.`

**Line 226:**
❌ `This means you can express both structure and computation in a single, coherent language with proper abstractions, control flow, and composition—eliminating the need for these dangerous workarounds.`
✅ `This means you can express both structure and computation in a single, coherent language with proper abstractions, control flow, and composition, eliminating the need for these dangerous workarounds.`

**Line 243:**
❌ `**LookML 2.0 remains essentially a markup language**—it lacks true programmability features like variables, functions, and composition.`
✅ `**LookML 2.0 remains essentially a markup language**. It lacks true programmability features like variables, functions, and composition.`

---

### amql/level-of-detail.md (NOT in sidebar, but listed)

Most em dashes here are actually acceptable as they're used for clarifications in headings.

---

### amql/metrics-by-example.md (NOT in sidebar directly, but cookbook landing)

**Line 9-11:**
❌ All have em dashes
✅ Replace with colons

---

## PATTERN RECOMMENDATIONS

**Hybrid Approach**: Use `--` for conversational inline asides, structured punctuation (`:` `.` `()`) for formal elements.

### 1. Code Comments (ALWAYS colon)
Replace all `—` with `:` in code comments:
```
// ❌ Bad — explanation
// ✅ Good — explanation
```
Becomes:
```
// ❌ Bad: explanation
// ✅ Good: explanation
```

### 2. Section Headers (ALWAYS colon)
Replace `— ` with `: ` in section headers:
```
## function() — what it does
```
Becomes:
```
## function(): what it does
```

### 3. Clause Connectors (CONTEXT-DEPENDENT)
**Two independent clauses that should breathe** → Period:
```
Statement A — statement B that stands alone.
```
Becomes:
```
Statement A. Statement B that stands alone.
```

**Inline aside/clarification in body text** → Double hyphen:
```
The metric adapts to context — dimensions give it shape
```
Becomes:
```
The metric adapts to context -- dimensions give it shape
```

### 4. Clarifications/Definitions (CONTEXT-DEPENDENT)
**In formal lists or structured content** → Colon:
```
**Term** — definition
```
Becomes:
```
**Term**: definition
```

**Inline parenthetical** → Parentheses:
```
Thing — detailed explanation of thing
```
Becomes:
```
Thing (detailed explanation of thing)
```

**Conversational inline clarification** → Double hyphen:
```
The result — a single aggregated value
```
Becomes:
```
The result -- a single aggregated value
```

### 5. Lists (ALWAYS colon)
When em dash follows a bolded term, use colon:
```
- **Term** — definition
```
Becomes:
```
- **Term**: definition
```

### Decision Tree

```
Is it a code comment? → Use :
Is it a section header? → Use :
Is it a list item? → Use :
Are they two complete sentences? → Use .
Is it a long parenthetical? → Use ()
Is it a quick inline aside in body text? → Use --
```

---

## IMPLEMENTATION PRIORITY

1. **Phase 1 (Urgent)**: `aql-vs-sql.md`, `best-practices.md` - most visible, most AI-tell
2. **Phase 2**: All `learn/` folder files - foundational content
3. **Phase 3**: `overview.md`, `order-of-operations.md`, `validation-rules.md` - reference material
4. **Phase 4**: Cookbook guides - less critical but should be consistent

Total estimate: ~300 replacements across 28 files.
