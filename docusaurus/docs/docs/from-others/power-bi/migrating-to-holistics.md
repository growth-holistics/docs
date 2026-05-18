---
title: "Migrating to Holistics"
sidebar_label: "Migrating to Holistics"
description: "A high-level guide for migrating a Power BI project to Holistics."
---

This is the overview of the migration process from Power BI → Holistics:

![power-bi-to-holistics](https://media.holistics.io/378f11b0-powerbi-to-holistics.png)

1. Convert your `.pbix` file to a `.pbip` project so the semantic model is exposed as TMDL text (File > Save As > `Power BI Project (*.pbip)`)

2. [Connect Holistics to your data warehouse](/docs/connect/)

3. Migrate the project one concept at a time:

- (Optional) Move heavy ETL out of Power Query (M) into upstream SQL or dbt
- Convert PBI **tables** to Holistics models (table or query type)
- Convert **relationships** to Holistics dataset relationships
- Convert **DAX measures** to AQL or SQL metrics
- Convert **calculated columns** to dimensions
- Rebuild **reports** as Holistics dashboards

4. Validation:

- Compare a sample of measure values between PBI and Holistics
- Re-create one report end-to-end and review with a stakeholder before scaling out

:::note Items that need manual migration

A few Power BI features map to Holistics concepts that live outside the `.pbip` project, so they can't be lifted from TMDL or JSON. Plan to re-create them manually:

| Power BI                                                                                                                | Holistics equivalent                                   | Notes                                                                            |
| ----------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------ | -------------------------------------------------------------------------------- |
| [Data alerts](https://learn.microsoft.com/en-us/power-bi/create-reports/service-set-data-alerts)                        | [Alerts](/docs/delivery/data-alert)                    | Re-create thresholds and recipients in Holistics.                                |
| [Scheduled refresh / subscription](https://learn.microsoft.com/en-us/power-bi/connect-data/refresh-data)                | [Schedule & email reports](/docs/delivery/export-data) | Holistics schedules send dashboard snapshots; no warehouse refresh job needed.   |
| [Embed in app / Publish to web](https://learn.microsoft.com/en-us/power-bi/developer/embedded/embedded-faq)             | [Embedded analytics](/embedded)                        | Embed tokens and iframe URLs must be reissued.                                   |
| [Share link / publish to web link](https://learn.microsoft.com/en-us/power-bi/collaborate-share/service-publish-to-web) | [Shareable link](/docs/delivery/shareable-links)       | Generate fresh links in Holistics and update any docs / wikis that point to PBI. |

Each of these has a Holistics [REST API](/api/) you can use to bulk-create them from a CSV or script, which is the fastest path when you have dozens of alerts or embeds to migrate.

:::

## Project structure

If you're used to a `.pbip` folder layout, here's how the same project looks in Holistics:

```
power-bi-project/                   holistics-project/
  project.pbip                        models/
  project.Dataset/                      tables/
    definition/                           orders.model.aml
      model.tmdl                          users.model.aml
      tables/orders.tmdl                queries/
      tables/users.tmdl                   active_users.model.aml
      expressions.tmdl  (M code)
  project.Report/                     datasets/
    definition.pbir                     ecommerce.dataset.aml
    report.json                         marketing.dataset.aml
                                      dashboards/
                                        sales.page.aml
                                        performance.page.aml
```

<!--
## Automating with AI

Most of the migration is automatable using agentic coding tools (Claude Code, Amp, Cursor, etc.) combined with [Holistics MCP](/as-code/development/mcp) and [Holistics CLI](/as-code/development/cli). Here's the breakdown:

| Step                              | Automation level | Why                                                                                                                                                                                                                        |
| --------------------------------- | ---------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **2. ETL out of Power Query (M)** | 🟡 Partial       | Simple M (filter/select/rename) translates to SQL deterministically. Multi-step merges, custom M functions, and pivots need human review.                                                                                  |
| **3. PBI tables → `.model.aml`**  | 🟢 High          | TMDL is structured text. Mapping is deterministic: `column` → `dimension`, `dataType` → `type`, `sourceColumn` → `#SOURCE.x`.                                                                                              |
| **4. DAX measures → AQL or SQL**  | 🟡 Partial       | `SUM/COUNT/AVG/MIN/MAX/DISTINCTCOUNT` are trivial. Time-intelligence (`SAMEPERIODLASTYEAR`, `DATESYTD`, `DATEADD`) follow templated AQL patterns. Complex `CALCULATE` + `FILTER` + iterators get flagged for human review. |
| **5. Relationships → datasets**   | 🟢 High          | TMDL `relationship` blocks map directly to `relationship(a.x > b.y, true)`. Cardinality + active flag are knowable from TMDL.                                                                                              |
| **6. Access control**             | 🔴 Low           | RLS in DAX uses `USERPRINCIPALNAME()` patterns; Holistics RLS is UI-driven. The agent can draft a checklist, not configure it.                                                                                             |
| **7. Reports → dashboards**       | 🟡 Partial       | `report.json` chart types, fields, and axis bindings map cleanly. Bookmarks, custom visuals, and conditional formatting need review.                                                                                       |
| **Validation**                    | 🟢 High          | The agent generates parallel SQL queries (PBI source vs. Holistics-compiled) and diffs the totals.                                                                                                                         |

### How the agentic process looks

```diagram
╭───────────────────╮     ╭──────────────────╮     ╭──────────────────╮
│ Inputs:           │────▶│ Agent loop       │────▶│ Outputs:         │
│ • .pbip folder    │     │ + Holistics MCP  │     │ • .model.aml     │
│ • Warehouse creds │     │ + skills         │     │ • .dataset.aml   │
│ • Holistics proj  │     │ + holistics CLI  │     │ • .page.aml      │
│ • Mapping rules   │     │                  │     │ • validate.sql   │
╰───────────────────╯     ╰──────────────────╯     ╰──────────────────╯
                                  │
                ╭─────────────────┼──────────────────╮
                ▼                 ▼                  ▼
         ╭────────────╮    ╭────────────╮     ╭────────────╮
         │ search_docs│    │ generate_  │     │ validate_  │
         │            │    │ aql        │     │ aql / CLI  │
         ╰────────────╯    ╰────────────╯     ╰────────────╯
```

Loop per artifact:

1. Read one TMDL or JSON file from the `.pbip` folder.
2. Call `search_docs` for any ambiguous syntax.
3. Generate the AML draft.
4. Call `validate_aql` (MCP) or `holistics aml validate` (CLI).
5. If invalid, self-correct. If complex (e.g. nested `CALCULATE`), flag for human review.
6. Move to the next file.

```diagram
        ╭───────────────────────────╮
        │ Pick next .pbip artifact  │◀──────────────────────────╮
        │  (TMDL table / DAX /      │                           │
        │   relationship / JSON)    │                           │
        ╰─────────────┬─────────────╯                           │
                      ▼                                         │
        ╭───────────────────────────╮                           │
        │ Read file contents        │                           │
        ╰─────────────┬─────────────╯                           │
                      ▼                                         │
        ╭───────────────────────────╮                           │
        │ Ambiguous syntax?         │                           │
        ╰──────┬──────────────┬─────╯                           │
           yes │              │ no                              │
               ▼              │                                 │
        ╭──────────────╮      │                                 │
        │ search_docs  │      │                                 │
        ╰──────┬───────╯      │                                 │
               ▼              ▼                                 │
        ╭───────────────────────────╮                           │
        │ Generate AML draft        │                           │
        │ (model / dataset / page)  │                           │
        ╰─────────────┬─────────────╯                           │
                      ▼                                         │
        ╭───────────────────────────╮                           │
        │ validate_aql /            │                           │
        │ holistics aml validate    │                           │
        ╰─────────────┬─────────────╯                           │
                      ▼                                         │
              ╭───────────────╮                                 │
              │ Valid?        │                                 │
              ╰──┬─────────┬──╯                                 │
             no │         │ yes                                 │
                ▼         ▼                                     │
       ╭──────────────╮  ╭───────────────────────────╮          │
       │ Too complex? │  │ Write to disk             │          │
       ╰──┬────────┬──╯  │  + log mapping            │          │
       no │        │ yes ╰─────────────┬─────────────╯          │
          │        ▼                   ▼                        │
          │  ╭──────────────╮  ╭───────────────────────────╮    │
          │  │ Flag for     │  │ More artifacts?           │    │
          │  │ human review │  ╰──┬─────────────────────┬──╯    │
          │  ╰──────┬───────╯ yes │                     │ no    │
          │         │             ╰─────────────────────│───────╯
          │         ▼                                   ▼
          │  ╭──────────────╮                  ╭──────────────╮
          ╰─▶│ Self-correct │                  │ Run parity   │
             │ + retry      │                  │ validation   │
             ╰──────┬───────╯                  ╰──────────────╯
                    │
                    ╰──▶ back to validate
```

### Inputs needed

**Required:**

- `.pbip` project folder (or `.pbix` converted via File > Save As).
- Holistics workspace + a data source pointing at the same warehouse Power BI uses.
- A target Holistics project (empty or partial).

**Recommended:**

- A mapping rules file: PBI table name → AML model name, schema overrides, naming conventions.
- A handful of sample queries from PBI with their expected output, used as anchors during validation.
- A list of measures marked "complex, human-only" so the agent skips them.

### Skills the agent uses

- [`develop-amql`](/as-code/skills/develop-amql) for authoring AML.
- `search-docs` for syntax lookup.
- `setup-holistics-cli` for `holistics aml validate`.
- `write-aql` and `visualize-data` for measure parity testing.
- A custom `convert-tmdl-to-aml` skill (to be built) that codifies the deterministic mapping rules so the agent doesn't re-derive them on every run.

## Validation checklist

- [ ] Connection to the same warehouse works in Holistics
- [ ] One model loads with sample data preview
- [ ] One measure value matches PBI for a known date range
- [ ] One relationship resolves the same join PBI used
- [ ] One dashboard mirrors a PBI report's totals
- [ ] RLS rules produce the same row counts per user

## Additional resources

- [Conceptual Differences](/docs/from-others/power-bi/conceptual-differences)
- [Project Structure](/docs/development/project)
- [Quickstart](/docs/quickstart)
- [AML Documentation](/as-code/aml)
- [AQL period comparison guide](/as-code/guides/aql-period-comparison)
- [Permission System](/docs/admin/permission-system)
-->
