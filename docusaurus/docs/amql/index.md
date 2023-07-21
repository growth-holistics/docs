---
slug: "/amql/"
title: "What is AMQL"
# sidebar_label: "What is AMQL"
description: "Enable data analysts to define analytics logic in code. Designed for anyone who works with analytics queries and want better reusability, composability, development productivity than currently possible."
---

:::info
AMQL is still in active development. If you're interested in trying out, please reach out to your Holistics account manager.
:::

## What is AMQL?

AMQL (Analytics Modeling & Querying Language) is **an integrated set of 2 analytics-as-code languages** designed by Holistics to enable data analysts to define analytics logic in code:
- **AML**: a declarative language used to describe data semantic model and analytics objects such as database tables, their relationship, and visualization
- **AQL**: a query language that leverages data semantic model defined in AML to query SQL databases in a higher abstraction manner, especially composing and reusing metric-based queries

AMQL is designed for data engineers, data analysts, analyst engineers, or anyone who works with analytics queries and want **better reusability, composability, development productivity** than currently possible with existing tools.

AMQL also comes with a VSCode extension and open source parser, type checker and interpreter.

## Why we built AMQL?

We strongly believe in the vision of **analytics as-code as the future of BI and analytics**. However, in our opinion, there is not an adequate existing analytics-as-code language.

Firstly, we believe there is a need for a **declarative language to define semantic model**, similar to how Ansible and Terraform revolutionized the way infrastructure is defined in code. When we look at existing declarative languages, there are languages like XML, JSON or YAML but each of them has their own limitations. The most suitable language is LookML but it is proprietary and only works with Looker.

Secondly, we also believe there is a need for a **new query language that can leverage the semantic model defined** in the first language, built to be concise, expressive while also suitable for adhoc analysis. We believe SQL is too low level as a language and solution like adding templating language (like dbt’s Jinja use) on top is just a band-aid.

Thus, in order to realize this vision, we created AMQL to be a complete analytics-as-code language.

