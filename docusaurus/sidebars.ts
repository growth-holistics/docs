import apiV2ReferenceSidebar from "./docs/api/v2/reference/sidebar";

const sidebars = {
  docs: [
    // ===== About Holistics =====
    {
      type: "category",
      label: "About Holistics",
      collapsible: false,
      items: [
        { type: "doc", id: "docs/intro" },
        { type: "doc", id: "docs/difference", label: "Why Holistics" },
        { type: "doc", id: "docs/how-holistics-works", label: "How Holistics Works" },
        { type: "doc", id: "docs/key-concepts", label: "Key Concepts" },
        { type: "doc", id: "docs/philosophy", label: "Product Philosophy" },
      ],
    },

    // ===== Guides =====
    {
      type: "category",
      label: "Guides",
      collapsible: true,
      collapsed: false,
      items: [
        // The in-page sections live in the right-rail "On this page" TOC (see the page's
        // exported `toc`), so the left nav just lists the page like every other doc.
        { type: "doc", id: "docs/guides/end-users", label: "End Users Handbook" },
      ],
    },

    // ===== Get Started =====
    {
      type: "category",
      label: "Get Started",
      collapsible: false,
      items: [
        { type: "doc", id: "docs/quickstart", label: "Quickstart" },
        {
          type: "link",
          label: "Playground",
          href: "https://playground.holistics.io/play",
        },
        {
          type: "category",
          label: "Walkthroughs",
          items: [
            "tutorials/getting-started",
            "tutorials/access-demo-account",
            {
              type: "category",
              label: "Develop a Dataset",
              items: [
                "tutorials/create-table-models",
                "tutorials/add-custom-fields",
                "tutorials/create-explore-dataset",
                "tutorials/add-relationships",
                "tutorials/using-aggregate-awareness",
              ],
            },
            {
              type: "category",
              label: "Develop a Dashboard",
              items: [
                "tutorials/create-a-dashboard",
                "tutorials/add-filters",
                "tutorials/interact-dashboard",
                "tutorials/use-drill-through",
                "tutorials/schedule-dashboard",
              ],
            },
          ],
        },
        {
          type: "category",
          label: "Coming From Other BI Tools",
          link: {
            type: "doc",
            id: "docs/from-others/index",
          },
          items: [
            {
              type: "category",
              label: "Looker",
              link: {
                type: "doc",
                id: "docs/from-others/looker/index",
              },
              items: [
                "docs/from-others/looker/index",
                {
                  type: "doc",
                  id: "docs/from-others/looker/conceptual-differences",
                },
                {
                  type: "doc",
                  id: "docs/from-others/looker/nested-aggregation",
                  label: "Nested Aggregation: Looker vs Holistics",
                },
                {
                  type: "doc",
                  id: "docs/from-others/looker/migration-guide",
                  label: "Migration Quickstart",
                },
                {
                  type: "category",
                  label: "Migrating Objects",
                  items: [
                    {
                      type: "doc",
                      id: "docs/from-others/looker/views-migration",
                      label: "Migrating View",
                    },
                    {
                      type: "doc",
                      id: "docs/from-others/looker/dimension-migration",
                      label: "Migrating Dimension",
                    },
                    {
                      type: "doc",
                      id: "docs/from-others/looker/measure-migration",
                      label: "Migrating Measure",
                    },
                    {
                      type: "doc",
                      id: "docs/from-others/looker/model-migration",
                      label: "Migrating Model",
                    },
                    {
                      type: "doc",
                      id: "docs/from-others/looker/explore-migration",
                      label: "Migrating Explore",
                    },
                    {
                      type: "doc",
                      id: "docs/from-others/looker/dashboard-migration",
                      label: "Migrating Dashboard",
                    },
                  ],
                },
                {
                  type: "doc",
                  id: "docs/from-others/looker/migration-tool",
                  label: "Migration Assistant Tool",
                },
              ],
            },
            {
              type: "category",
              label: "Power BI",
              link: {
                type: "doc",
                id: "docs/from-others/power-bi/index",
              },
              items: [
                "docs/from-others/power-bi/index",
                {
                  type: "doc",
                  id: "docs/from-others/power-bi/conceptual-differences",
                  label: "Conceptual Differences",
                },
                {
                  type: "doc",
                  id: "docs/from-others/power-bi/migrating-to-holistics",
                  label: "Migrating to Holistics",
                },
              ],
            },
          ],
        },
        {
          type: "category",
          label: "Product Versions",
          items: [
            {
              type: "doc",
              id: "docs/product-versions/overview",
              label: "All Product Versions",
            },
            "docs/product-versions/check-version",
            "docs/product-versions/3.0-vs-4.0",
            "as-code/3.0-to-4.0-migration",
          ],
        },
      ],
    },

    // ===== AML & Semantic Layer =====
    // Parallel to "AQL & Metrics": AML is the language, the semantic layer
    // is what it expresses. The section flows: Connect → AML language →
    // Building blocks (models, relationships, datasets) → Patterns →
    // Reusability → Operations → Open Semantic Layer.
    {
      type: "category",
      collapsible: false,
      label: "AML & Semantic Layer",
      items: [
        { type: "doc", id: "docs/modeling/index", label: "Overview" },
        {
          type: "category",
          label: "Connect Database",
          link: {
            type: "doc",
            id: "docs/connect/connect",
          },
          items: [
            {
              type: "doc",
              id: "docs/connect/connect",
              label: "Quickstart",
            },
            {
              type: "category",
              label: "Direct Connection",
              link: { type: "doc", id: "docs/connect/connect-direct" },
              items: [
                "docs/connect/ip-whitelisting",
                "docs/connect/allow-remote-connections",
              ],
            },
            {
              type: "category",
              label: "Reverse SSH Tunnel",
              link: { type: "doc", id: "docs/connect/connect-tunnel/index" },
              items: [
                {
                  type: "doc",
                  id: "docs/connect/connect-tunnel/index",
                  label: "Overview",
                },
                "docs/connect/connect-tunnel/auto",
                "docs/connect/connect-tunnel/manual",
              ],
            },
            { type: "doc", id: "docs/connect/create-db-user" },
            { type: "doc", id: "docs/connect/dont-have-sql-database" },
            {
              type: "doc",
              id: "docs/datetimes/database-setup-for-timezones",
              label: "Database Setup for Timezones",
            },
            {
              type: "category",
              label: "Supported Databases",
              link: { type: "doc", id: "docs/connect/databases-supported" },
              items: [
                "docs/connect/databases/amazon-athena",
                "docs/connect/databases/azure-mssql",
                "docs/connect/databases/bigquery",
                "docs/connect/databases/clickhouse",
                "docs/connect/databases/databricks",
                "docs/connect/databases/motherduck",
                "docs/connect/databases/oracle",
                "docs/connect/databases/snowflake",
                "docs/connect/databases/sql-server",
              ],
            },
            {
              type: "category",
              label: "DB-specific FAQs",
              items: [
                {
                  label: "MySQL",
                  type: "category",
                  items: [
                    "docs/connect/faqs/unicode-character-display-error-with-mysql",
                    "docs/connect/faqs/handle-json-in-mysql",
                  ],
                },
                {
                  label: "BigQuery",
                  type: "category",
                  items: [
                    "docs/connect/faqs/bigquery-too-many-subqueries-query-too-complex",
                    "docs/connect/faqs/bigquery-date-sharded-table",
                    "docs/connect/faqs/bigquery-datetime-partition-handling",
                    "docs/connect/faqs/handle-record-type-in-bigquery",
                  ],
                },
                {
                  label: "Snowflake",
                  type: "category",
                  items: [
                    "docs/connect/faqs/snowflake-query-multiple-databases",
                  ],
                },
                {
                  label: "PostgreSQL",
                  type: "category",
                  items: [
                    "docs/connect/faqs/postgresql-cancelling-statement-conflict-recovery",
                    "docs/connect/faqs/postgresql-use-materialized-views",
                  ],
                },
                {
                  label: "Redshift",
                  type: "category",
                  items: [
                    "docs/connect/faqs/redshift-avg-function-rounds-results",
                  ],
                },
                {
                  label: "Presto",
                  type: "category",
                  items: [
                    "docs/connect/faqs/catalogue-must-be-specified-error-with-presto",
                  ],
                },
                {
                  label: "Clickhouse",
                  type: "category",
                  items: ["docs/connect/faqs/clickhouse-limitations"],
                },
              ],
            },
            {
              type: "category",
              label: "Connection Settings",
              link: {
                type: "generated-index",
                slug: "/docs/connect/settings",
              },
              items: [
                {
                  type: "doc",
                  id: "docs/connect/query-timeout",
                  label: "Query Timeout",
                },
                {
                  type: "doc",
                  id: "docs/connect/settings/enable-holistics-canal",
                },
              ],
            },
            {
              type: "doc",
              id: "docs/data-source-management",
              label: "Connection Management",
            },
          ],
        },
        {
          type: "category",
          label: "Build Data Models",
          items: [
            {
              type: "category",
              label: "AML Basics",
              link: { type: "doc", id: "as-code/aml/overview" },
              items: [
                { type: "doc", id: "as-code/amql/aml-vs-yaml", label: "AML vs YAML" },
                { type: "doc", id: "as-code/amql/design-principles", label: "AML Design Principles" },
              ],
            },
            { type: "doc", id: "docs/data-model" },
            { type: "doc", id: "docs/table-models", label: "Table Models" },
            {
              type: "category",
              label: "Query Models",
              link: { type: "doc", id: "docs/query-models" },
              items: [
                { type: "doc", id: "docs/query-models", label: "Query Models" },
                {
                  type: "doc",
                  id: "docs/modeling/persistence",
                  label: "Model Persistence",
                },
              ],
            },

            {
              type: "doc",
              id: "docs/model-fields",
              label: "Dimensions & Measures",
            },
            {
              type: "doc",
              id: "docs/modeling/param-fields",
              label: "Parameter Fields",
            },
            { type: "doc", id: "docs/data-types", label: "Data Types" },
          ],
        },
        { type: "doc", id: "docs/relationships", label: "Build Relationships" },
        {
          type: "category",
          label: "Build Datasets",
          items: [
            { type: "doc", id: "docs/datasets/dataset" },
            { type: "doc", id: "docs/datasets/custom-views" },
            {
              type: "doc",
              id: "docs/modeling/dimensions-in-datasets",
              label: "Build Dataset Dimensions",
            },
            {
              type: "doc",
              id: "docs/modeling/metrics-in-datasets",
              label: "Build Dataset Metrics",
            },
          ],
        },
        {
          type: "category",
          label: "Joins",
          items: [
            {
              type: "doc",
              id: "docs/joins/relationships-vs-joins",
              label: "Relationships vs Joins",
            },
            "docs/joins/how-joins-work",
            {
              type: "doc",
              id: "docs/joins/path-ambiguity",
              label: "Handle Path Ambiguity",
            },
            {
              type: "doc",
              id: "docs/joins/filter-direction",
              label: "Filter Direction",
            },
            {
              type: "doc",
              id: "docs/joins/troubleshooting-fanout",
              label: "Fanout Issue",
            },
          ],
        },
        {
          type: "category",
          label: "Modeling Patterns",
          items: [
            {
              type: "doc",
              id: "docs/modeling/modeling-patterns/index",
              label: "Modeling Patterns",
            },
            {
              type: "doc",
              id: "docs/modeling/modeling-patterns/star-schema",
              label: "Star Schema",
            },
            {
              type: "doc",
              id: "docs/modeling/modeling-patterns/galaxy-schema",
              label: "Galaxy Schema (Fact Constellation)",
            },
            {
              type: "doc",
              id: "docs/modeling/modeling-patterns/snowflake-dimensions",
              label: "Snowflake Dimensions",
            },
            {
              type: "doc",
              id: "docs/modeling/modeling-patterns/role-playing-dimensions",
              label: "Role-Playing Dimensions",
            },
            {
              type: "doc",
              id: "docs/modeling/non-additive-metrics",
              label: "Non-Additive Metrics",
            },
            {
              type: "doc",
              id: "docs/modeling/modeling-patterns/control-dimensions-for-metric",
              label: "Controlling Which Dimensions Can Be Used With a Metric",
            },
          ],
        },
        {
          type: "category",
          label: "Reuse & Extend Models",
          link: { type: "doc", id: "as-code/aml/reusability-overview" },
          items: [
            "as-code/aml/reusability-guide",
            {
              type: "category",
              label: "Use Cases",
              items: [
                "as-code/guides/const-reuse-sql-definitions",
                "as-code/guides/extend-metric-store",
                "as-code/guides/extend-reuse-modify-expose-data",
                "as-code/guides/extend-reuse-modify-values",
                "as-code/guides/extend-create-new-models-on-the-fly",
              ],
            },
          ],
        },
        {
          type: "category",
          label: "Aggregate Awareness",
          items: [
            "docs/aggregate-awareness/overview",
            "docs/aggregate-awareness/quick-start",
            "docs/aggregate-awareness/persistence",
            "docs/aggregate-awareness/dimension-awareness",
            "docs/aggregate-awareness/join-awareness",
            "docs/aggregate-awareness/time-granularity-awareness",
            "docs/aggregate-awareness/metric-awareness",
            "as-code/aml/use-cases/build-multiple-pre-aggregates",
            "docs/aggregate-awareness/faqs",
          ],
        },
        {
          type: "category",
          label: "Modeling Best Practices",
          link: { type: "doc", id: "best-practices/modeling/intro" },
          items: [
            "guides/using-date-dim-model",
            "best-practices/modeling/organize-project",
            "best-practices/modeling/design-models",
            "best-practices/modeling/write-transform",
            "best-practices/modeling/meaning-name",
            "docs/datasets/best-practices",
          ],
        },
        { type: "doc", id: "docs/import-csv" },
        { type: "doc", id: "docs/open-semantic-layer", label: "Open Semantic Layer" },
      ],
    },

    // ===== Holistics AI =====
    // Placed after Semantic Layer & Modeling: AI is structurally downstream
    // of the foundation. Builders model first, then ask AI. Marketing leads
    // with AI as the wedge; docs lead with the foundation that makes it work.
    {
      type: "category",
      collapsible: false,
      label: "Holistics AI",
      items: [
        "docs/ai/index",
        "docs/ai/capabilities",
        "docs/ai/architecture",
        {
          type: "category",
          collapsible: true,
          label: "AI Context",
          items: [
            "docs/ai/context/overview",
            "docs/ai/context/semantic-and-reporting-layers",
            "docs/ai/context/custom-context",
            "docs/ai/context/conversation-context",
          ],
        },
        "docs/ai/skills",
        "docs/ai/chat-history",
        {
          type: "category",
          collapsible: true,
          label: "Setup & Administration",
          items: [
            "docs/ai/ai-settings",
            "docs/ai/enable-ai",
            "docs/ai/data-access-and-policy",
            "docs/ai/user-access",
            "docs/ai/bring-your-own-llm",
          ],
        },
        {
          type: "category",
          collapsible: true,
          label: "Connect External Tools",
          items: [
            "docs/ai/connect-external-tools/connect-ai-tools",
            "docs/ai/connect-external-tools/openai-api",
            "docs/ai/connect-external-tools/slack",
            "docs/ai/connect-external-tools/mcp-server",
          ],
        },
        "docs/ai/run-ai-functions",
      ],
    },

    // ===== AQL (querying language; metric-centric learning track) =====
    // AML (the modeling DSL) lives in the Semantic Layer & Modeling section as
    // "Modeling as Code". Pure-lookup material lives in the Reference topnav.
    {
      type: "category",
      collapsible: false,
      label: "Query with AQL",
      items: [
        {
          type: "doc",
          id: "as-code/aql/overview",
          label: "Overview",
        },
        {
          type: "doc",
          id: "as-code/aql/aql-vs-sql",
          label: "Why AQL vs SQL",
        },
        {
          type: "doc",
          id: "as-code/aql/learn-in-30-minutes",
          label: "AQL in 30 Minutes",
        },
        {
          type: "doc",
          id: "as-code/aql/from-sql",
          label: "From SQL",
        },
        {
          type: "doc",
          id: "as-code/aql/where-to-define-aql",
          label: "Where to Define AQL",
        },
        {
          type: "category",
          label: "Foundations",
          items: [
            {
              type: "doc",
              id: "as-code/aql/learn/what-aql-is-for",
              label: "What AQL Is For",
            },
            {
              type: "doc",
              id: "as-code/aql/learn/pipe",
              label: "The Pipe Operator",
            },
            {
              type: "doc",
              id: "as-code/aql/learn/filtering",
              label: "Filtering",
            },
            {
              type: "doc",
              id: "as-code/aql/learn/grouping",
              label: "Grouping and Aggregation",
            },
            {
              type: "doc",
              id: "as-code/aql/learn/cross-model",
              label: "Cross-Model Queries",
            },
            {
              type: "doc",
              id: "as-code/aql/learn/defining-a-metric",
              label: "Defining a Metric",
            },
            {
              type: "doc",
              id: "as-code/aql/learn/metric-context",
              label: "Metric Context",
            },
          ],
        },
        {
          type: "category",
          label: "Advanced Patterns",
          items: [
            {
              type: "doc",
              id: "as-code/aql/learn/level-of-detail",
              label: "Level of Detail",
            },
            {
              type: "doc",
              id: "as-code/aql/learn/nested-aggregation",
              label: "Nested Aggregation",
            },
            {
              type: "doc",
              id: "as-code/aql/learn/time-comparisons",
              label: "Time Comparisons",
            },
            {
              type: "doc",
              id: "as-code/aql/order-of-operations",
              label: "Order of Operations",
            },
            {
              type: "doc",
              id: "reference/aql/where-vs-filter",
              label: "where vs filter",
            },
          ],
        },
        {
          type: "category",
          label: "Cookbook",
          items: [
            "as-code/amql/metrics-by-example",
            "as-code/amql/level-of-detail",
            {
              type: "category",
              label: "Time-based Calculations",
              items: [
                "as-code/guides/aql-moving-average",
                "as-code/guides/aql-period-comparison",
                "as-code/guides/aql-cohort-retention",
                "as-code/guides/aql-cumulative-metrics",
                "as-code/guides/aql-multi-period-kpi-summary",
                "as-code/guides/aql-customer-order-frequency",
              ],
            },
            {
              type: "category",
              label: "Multi-aggregation Metrics",
              items: [
                "as-code/guides/aql-percent-of-total",
                "as-code/guides/aql-nested-aggregation",
                "as-code/guides/aql-rank",
                "as-code/guides/aql-semi-additive-calculation",
              ],
            },
          ],
        },
        {
          type: "category",
          label: "Rules & Best Practices",
          items: [
            {
              type: "doc",
              id: "as-code/aql/validation-rules",
              label: "Validation Rules",
            },
            {
              type: "doc",
              id: "as-code/aql/best-practices",
              label: "Best Practices",
            },
          ],
        },
        {
          type: "category",
          label: "Troubleshooting",
          items: [
            "as-code/reference/troubleshooting",
            "as-code/reference/common-relationships-problems",
          ],
        },
      ],
    },

    // ===== Analytics-as-Code (was "Developer Workflow") =====
    {
      type: "category",
      label: "Analytics-as-Code",
      collapsible: false,
      link: { type: "doc", id: "docs/analytics-as-code/index" },
      items: [
        { type: "doc", id: "docs/analytics-as-code/index", label: "Overview" },
        {
          type: "category",
          label: "Project & Workspace",
          items: [
            { type: "doc", id: "docs/development/project", label: "Project Structure" },
            { type: "doc", id: "docs/development/aml-studio", label: "Development Workspace" },
          ],
        },
        {
          type: "category",
          label: "Version Control (Git)",
          items: [
            {
              type: "doc",
              id: "docs/git-version-control/index",
              label: "Version Control with Git",
            },
            { type: "doc", id: "docs/git-version-control/external-git" },
            { type: "doc", id: "docs/git-version-control/connect-with-github-app" },
            { type: "doc", id: "docs/git-version-control/connect-with-ssh-deploy-key" },
            { type: "doc", id: "docs/git-version-control/branch-management" },
            { type: "doc", id: "docs/git-version-control/version-restore" },
            {
              type: "doc",
              id: "docs/git-version-control/resolve-merge-conflicts",
            },
          ],
        },
        {
          type: "category",
          label: "Pull Request Workflow",
          link: {
            type: "doc",
            id: "docs/continuous-integration/pr-workflow-auto-deploy",
          },
          items: [
            "docs/continuous-integration/pr-workflow-auto-deploy",
            "docs/continuous-integration/github-pr-workflow",
            "docs/continuous-integration/gitlab-mr-workflow",
          ],
        },
        {
          type: "doc",
          id: "docs/development/code-search",
          label: "Code Search",
        },
        {
          type: "category",
          label: "CI/CD",
          items: [
            {
              type: "doc",
              id: "docs/development/dev-prod-mode",
              label: "Code Deployment",
            },
            {
              type: "doc",
              id: "docs/continuous-integration/index",
              label: "CI/CD Overview",
            },
            {
              type: "doc",
              id: "docs/continuous-integration/validation-api",
              label: "Validation API",
            },
            { type: "doc", id: "docs/continuous-integration/auto-publish" },
          ],
        },
        {
          type: "category",
          label: "Multi-Environment Setup",
          items: [
            {
              type: "doc",
              id: "docs/development/dynamic-data-source",
              label: "Dynamic Data Sources",
            },
            {
              type: "doc",
              id: "docs/development/dynamic-schema",
              label: "Dynamic Schemas",
            },
            {
              type: "doc",
              id: "docs/continuous-integration/dynamic-dev-prod-environment",
              label: "Dynamic Environments",
            },
          ],
        },
        {
          type: "category",
          label: "dbt Integration",
          link: { type: "doc", id: "docs/dbt-integration/index" },
          items: [
            "docs/dbt-integration/index",
            "docs/dbt-integration/core",
            "docs/dbt-integration/cloud",
            "docs/dbt-integration/when-to-model-in-dbt-vs-holistics",
            "docs/continuous-integration/automatic-dbt-integration",
          ],
        },
        {
          type: "category",
          label: "DataHub Integration",
          link: { type: "doc", id: "docs/datahub-integration/index" },
          items: [
            "docs/datahub-integration/index",
            "docs/datahub-integration/setup",
          ],
        },
        { type: "doc", id: "docs/development/local-agentic-development" },
        { type: "doc", id: "docs/development/vscode-extension" },
      ],
    },

    // ===== Analyze & Share (Exploration & Analysis + Sharing Data merged) =====
    {
      type: "category",
      collapsible: false,
      label: "Analyze & Share",
      items: [
        {
          type: "category",
          label: "Explore Data",
          items: [
            "docs/data-exploration",
            {
              type: "category",
              label: "Filters and Conditions",
              items: [
                "docs/top-bottom-n-filter",
                "docs/filters/show-row-no-data-applying-filter",
                "docs/filter-with-condition-group",
                "docs/data-exploration/condition-expressions",
              ],
            },
            {
              type: "category",
              label: "Ad-hoc Fields",
              items: ["docs/ad-hoc-fields", "docs/modeling/field-promotion"],
            },
            "docs/actions",
            { type: "doc", id: "docs/data-format" },
            { type: "doc", id: "docs/datetimes/date-parts", label: "Date Parts" },
          ],
        },
        {
          type: "category",
          label: "Build Dashboards",
          items: [
            {
              type: "doc",
              id: "docs/dashboards/index",
              label: "Canvas Dashboard",
            },
            "docs/dashboards/tabs",
            "docs/dashboards/visualization-blocks",
            {
              type: "doc",
              id: "docs/canvas-dashboard/text-block",
              label: "Text, Markdown, HTML Blocks",
            },
            {
              type: "category",
              label: "Reused Blocks",
              link: { type: "doc", id: "docs/reused-blocks" },
              items: [
                "docs/reused-blocks",
                {
                  type: "doc",
                  id: "docs/canvas-dashboard/guides/build-library-blocks",
                  label: "Block Library - Reusable Components",
                },
                "docs/canvas-dashboard/reusable-components",
              ],
            },
            "docs/canvas-dashboard/mobile-responsive",
            "docs/dashboards/default-dashboard-template",
            "docs/dashboards/settings",
            "docs/dashboards/quick-dashboards",
            {
              type: "category",
              label: "Guides",
              items: [
                "docs/canvas-dashboard/guides/embed-external-content",
                "docs/canvas-dashboard/build-similar-dashboards",
                "docs/canvas-dashboard/build-resuable-dashboards-for-multiple-clients",
              ],
            },
            "best-practices/dashboard",
          ],
        },
        {
          type: "category",
          label: "Dashboard Controls",
          items: [
            {
              type: "category",
              label: "Filter Controls",
              items: [
                "docs/filters/index",
                "docs/filters/field-filters",
                {
                  type: "category",
                  label: "Manual Filters",
                  items: [
                    "docs/filters/text-filters",
                    "docs/filters/number-filters",
                    "docs/filters/truefalse-filters",
                    "docs/filters/date-filters",
                    "docs/datetimes/relative-dates",
                  ],
                },
                "docs/filters/parent-child",
                {
                  type: "doc",
                  id: "docs/url-parameters",
                  label: "Passing Filter Parameters via URL",
                },
              ],
            },
            {
              type: "category",
              label: "Date Controls",
              items: [
                "docs/dashboards/date-drill-controls",
                "docs/dashboards/pop-controls",
              ],
            },
            {
              type: "category",
              label: "Dynamic Controls",
              items: [
                {
                  type: "doc",
                  id: "docs/modeling/dynamic-dimensions",
                  label: "Dynamic Dimensions Selection",
                },
                {
                  type: "doc",
                  id: "docs/modeling/dynamic-measures",
                  label: "Dynamic Metrics Selection",
                },
                {
                  type: "doc",
                  id: "docs/modeling/dynamic-conditions",
                  label: "Dynamic Conditions in Visualization Block",
                },
                {
                  type: "category",
                  label: "Dynamic Metric",
                  link: {
                    type: "doc",
                    id: "docs/modeling/dynamic-metric-definition/index",
                  },
                  items: [
                    {
                      type: "doc",
                      id: "docs/modeling/dynamic-metric-definition/index",
                      label: "Dynamic Metrics Definition",
                    },
                    {
                      type: "doc",
                      id: "docs/modeling/dynamic-metric-definition/dynamic-metric-condition",
                      label: "Dynamic Metric Conditions",
                    },
                    {
                      type: "doc",
                      id: "docs/modeling/dynamic-metric-definition/dynamic-currency-conversion",
                      label: "Dynamic Currency Conversion",
                    },
                    {
                      type: "doc",
                      id: "docs/modeling/dynamic-metric-definition/dynamic-top-n",
                      label: "Dynamic Top N",
                    },
                  ],
                },
                {
                  type: "doc",
                  id: "docs/modeling/query-parameters",
                  label: "Dynamic Query Model",
                },
              ],
            },
          ],
        },
        {
          type: "category",
          label: "Interact with Dashboards",
          items: [
            "docs/interactions/interact-with-canvas-dashboard",
            "docs/interactions/filter-data",
            "docs/cross-filtering",
            {
              type: "doc",
              id: "docs/interactions/date-drills",
              label: "Date Drill",
            },
            "docs/interactions/drill-through",
            {
              type: "doc",
              id: "docs/interactions/drill-down",
              label: "Drill-down and Break Down",
            },
            "docs/interactions/view-underlying-data",
          ],
        },
        {
          type: "category",
          label: "Analytic Functions",
          items: [
            "docs/reporting/period-comparison",
            "docs/running-total",
            "docs/moving-calculation",
            "docs/percent-of-total",
            "docs/trend-line",
            "docs/reference-line",
          ],
        },
        {
          type: "category",
          label: "Popular Use Cases",
          items: [
            "guides/setting-goal-metric-in-holistics",
            "guides/adding-annotations-to-charts",
            "guides/filter-array-field",
            "docs/show-all-dim-values",
          ],
        },
        "docs/query-editor",
        {
          type: "category",
          label: "Share & Deliver",
          items: [
            { type: "doc", id: "docs/delivery/export-data" },
            { type: "doc", id: "docs/delivery/shareable-links" },
            { type: "doc", id: "docs/delivery/public-embedding" },
            {
              type: "category",
              label: "External Destinations",
              link: {
                type: "generated-index",
                slug: "/docs/delivery/external",
              },
              items: [
                "docs/delivery/email-schedules",
                "docs/delivery/slack-schedules",
                "docs/delivery/google-sheets",
                "docs/delivery/sftp-schedules",
                "docs/delivery/telegram-schedules",
                "docs/delivery/notify-failed-deliveries",
              ],
            },
            {
              type: "category",
              label: "Data Alerts",
              link: { type: "doc", id: "docs/delivery/data-alert" },
              items: [
                { type: "doc", id: "docs/delivery/data-alert" },
                { type: "doc", id: "docs/delivery/webhook" },
              ],
            },
          ],
        },
      ],
    },

    // ===== Find & Organize Content =====
    // Workspace UX for finding and organizing dashboards, datasets, and
    // models. Cross-cuts all content types; not modeling, not admin-only.
    {
      type: "category",
      label: "Find & Organize Content",
      collapsible: false,
      items: [
        "docs/find-organize/search-and-bookmark",
        "docs/find-organize/tags",
        "docs/find-organize/content-endorsement",
        "docs/find-organize/archive",
        "best-practices/tagging",
      ],
    },

    {
      type: "category",
      label: "Others",
      collapsible: false,
      items: [
        {
          type: "category",
          label: "Legacy features",
          items: [
            {
              type: "category",
              label: "Holistics Expression (Legacy)",
              items: [
                "docs/expression/intro",
                "docs/expression/aggregator-functions",
                "docs/expression/logical-functions",
                "docs/expression/functions-that-handle-null-or-zero-value",
                "docs/expression/time-intelligence-functions",
              ],
            },
          ],
        },
        {
          label: "FAQs",
          type: "category",
          items: [
            "faqs/intro",
            "faqs/create-reports-from-sql",
            "guides/join-tables",
            "faqs/troubleshoot-modeling",
            "faqs/troubleshoot-reporting",
            "faqs/view-options",
            {
              label: "Google Spreadsheets",
              type: "category",
              items: ["faqs/error-when-working-with-google-spreadsheet"],
            },
          ],
        },
      ],
    },
  ],

  admin: [
    { type: "doc", id: "docs/admin/index", label: "Admin Overview" },

    // ===== Users & Roles =====
    {
      type: "category",
      label: "Users & Roles",
      collapsible: false,
      items: [
        "docs/admin/permission-system",
        "docs/admin/manage-users",
        "docs/admin/user-roles",
        {
          type: "category",
          label: "User Attributes",
          items: [
            { type: "doc", id: "docs/admin/user-attributes/index", label: "Overview" },
            { type: "doc", id: "docs/admin/user-attributes/use-in-aql", label: "Use User Attributes in AQL" },
          ],
        },
        { type: "doc", id: "docs/admin/impersonation", label: "Impersonation" },
        { type: "doc", id: "docs/admin/manage-users-personal-content", label: "Manage Personal Content" },
      ],
    },

    // ===== Data Access Control =====
    {
      type: "category",
      label: "Data Access Control",
      collapsible: false,
      items: [
        { type: "doc", id: "docs/access-control/row-level-permission", label: "Row-Level Permission" },
        { type: "doc", id: "docs/access-control/row-level-permission-as-code", label: "Row-Level Permission (As-Code)" },
        { type: "doc", id: "docs/access-control/column-level-permission", label: "Column-Level Permission" },
        { type: "doc", id: "docs/access-control/date-based-access-control", label: "Date-Based Access Control" },
        {
          type: "category",
          label: "Database Passthrough Authentication",
          link: { type: "doc", id: "docs/access-control/database-passthrough-authentication/index" },
          items: [
            { type: "doc", id: "docs/access-control/database-passthrough-authentication/databricks", label: "Databricks" },
            { type: "doc", id: "docs/access-control/database-passthrough-authentication/snowflake", label: "Snowflake" },
          ],
        },
        "docs/access-control/custom-access-request-page",
      ],
    },

    // ===== Authentication =====
    {
      type: "category",
      label: "Authentication",
      collapsible: false,
      items: [
        { type: "doc", id: "docs/authentication/index", label: "Overview" },
        { type: "doc", id: "docs/authentication/2fa", label: "Two-Factor Authentication (2FA)" },
        {
          type: "category",
          label: "SAML/SSO",
          items: [
            { type: "doc", id: "docs/authentication/sso/index", label: "Overview" },
            { type: "doc", id: "docs/authentication/sso/okta", label: "Okta" },
            { type: "doc", id: "docs/authentication/sso/entra-id", label: "Entra ID (Azure AD)" },
          ],
        },
        {
          type: "category",
          label: "SCIM Provisioning",
          items: [
            { type: "doc", id: "docs/authentication/sso/scim", label: "SCIM" },
            { type: "doc", id: "docs/authentication/sso/scim-okta", label: "SCIM (Okta)" },
          ],
        },
      ],
    },

    // ===== Security & Compliance =====
    {
      type: "category",
      label: "Security & Compliance",
      collapsible: false,
      items: [
        "docs/security-compliance/data-security",
        {
          type: "category",
          label: "Data Handling",
          items: [
            "docs/security-compliance/data-centers",
            "docs/security-compliance/data-retention",
            "docs/security-compliance/responsible-disclosure",
            // Canonical home is Workspace Settings; cross-linked here for discoverability.
            { type: "link", label: "IP Whitelisting", href: "/docs/security-compliance/ip-whitelisting" },
          ],
        },
        {
          type: "category",
          label: "Compliance",
          items: [
            "docs/security-compliance/gdpr",
            "docs/security-compliance/soc2",
          ],
        },
        {
          type: "category",
          label: "Legal",
          items: [
            "docs/security-compliance/terms-of-service",
            "docs/security-compliance/data-processing-agreement",
            { type: "doc", id: "docs/security-compliance/annex-subject-matter", label: "Annex 1: Subject Matter" },
            { type: "doc", id: "docs/security-compliance/annex-security-measures", label: "Annex 2: Security Measures" },
            { type: "doc", id: "docs/security-compliance/annex-sub-processors", label: "Annex 3: Sub-processors" },
            { type: "doc", id: "docs/security-compliance/annex-eu-scc-controller-to-processor", label: "Annex 4A: EU SCC (C2P)" },
            { type: "doc", id: "docs/security-compliance/annex-eu-scc-processor-to-processor", label: "Annex 4B: EU SCC (P2P)" },
            { type: "doc", id: "docs/security-compliance/annex-uk-scc", label: "Annex 5: UK SCC" },
            "docs/security-compliance/privacy-policy",
            {
              type: "category",
              label: "Archive",
              collapsed: true,
              link: { type: "doc", id: "docs/security-compliance/archive/index" },
              items: [
                {
                  type: "category",
                  label: "DPA",
                  collapsed: true,
                  items: [
                    "docs/security-compliance/archive/data-processing-agreement/2022-08-24",
                    "docs/security-compliance/archive/data-processing-agreement/2022-03-15",
                    "docs/security-compliance/archive/data-processing-agreement/2021-12-13",
                  ],
                },
                {
                  type: "category",
                  label: "Terms of Service",
                  collapsed: true,
                  items: [
                    "docs/security-compliance/archive/terms-of-service/2024-12-24",
                    "docs/security-compliance/archive/terms-of-service/2024-10-03",
                    "docs/security-compliance/archive/terms-of-service/2024-05-24",
                    "docs/security-compliance/archive/terms-of-service/2023-03-20",
                    "docs/security-compliance/archive/terms-of-service/2020-06-02",
                  ],
                },
                {
                  type: "category",
                  label: "Privacy Policy",
                  collapsed: true,
                  items: [
                    "docs/security-compliance/archive/privacy-policy/2023-12-29",
                    "docs/security-compliance/archive/privacy-policy/2018-05-25",
                  ],
                },
                {
                  type: "category",
                  label: "GDPR Statement",
                  collapsed: true,
                  items: [
                    "docs/security-compliance/archive/gdpr/2022-07-06",
                    "docs/security-compliance/archive/gdpr/2021-08-20",
                  ],
                },
                {
                  type: "category",
                  label: "DPA Annexes (pre-2026-06-12)",
                  collapsed: true,
                  items: [
                    "docs/security-compliance/archive/annex-subject-matter/2026-06-11",
                    "docs/security-compliance/archive/annex-security-measures/2026-06-11",
                    "docs/security-compliance/archive/annex-sub-processors/2026-06-11",
                    "docs/security-compliance/archive/data-security/2026-06-11",
                  ],
                },
              ],
            },
          ],
        },
      ],
    },

    // ===== Performance & Jobs =====
    {
      type: "category",
      label: "Performance & Jobs",
      collapsible: false,
      items: [
        {
          type: "category",
          label: "Performance",
          link: { type: "doc", id: "docs/performance/index" },
          items: [
            { type: "doc", id: "docs/performance/index", label: "Overview" },
            { type: "doc", id: "docs/performance/report-running-mechanism", label: "Report Running Mechanism" },
            { type: "doc", id: "docs/performance/troubleshooting", label: "Performance Troubleshooting" },
            { type: "doc", id: "docs/performance/data-caching", label: "Data Caching" },
            "docs/performance/canal-engine",
          ],
        },
        {
          type: "category",
          label: "Jobs",
          items: [
            { type: "doc", id: "docs/jobs/queues-and-workers", label: "Job Queues & Workers" },
            { type: "doc", id: "docs/jobs/controls", label: "Job Controls" },
            { type: "doc", id: "docs/jobs/deduplication", label: "Job Deduplication" },
            { type: "doc", id: "docs/jobs/report-slow-jobs", label: "Report Slow-Running Jobs" },
          ],
        },
      ],
    },

    // ===== Workspace Settings =====
    {
      type: "category",
      label: "Workspace Settings",
      collapsible: false,
      items: [
        { type: "doc", id: "docs/admin/row-limits" },
        { type: "doc", id: "docs/admin/maintenance-mode" },
        { type: "doc", id: "docs/security-compliance/ip-whitelisting", label: "IP Whitelisting" },
        { type: "doc", id: "docs/datetimes/timezones", label: "Timezone Settings" },
        { type: "doc", id: "docs/datetimes/week-start-day", label: "Week Start Day" },
      ],
    },

    // ===== Integrations =====
    {
      type: "category",
      label: "Integrations",
      collapsible: false,
      items: [
        { type: "doc", id: "docs/integrations/slack", label: "Slack" },
        { type: "link", label: "Git", href: "/docs/git-version-control/" },
        { type: "link", label: "dbt", href: "/docs/dbt-integration/" },
        { type: "link", label: "DataHub", href: "/docs/datahub-integration/" },
        { type: "link", label: "Google Sheets", href: "/docs/delivery/google-sheets" },
        { type: "link", label: "Webhook", href: "/docs/delivery/webhook" },
      ],
    },

    // ===== Look & Feel =====
    {
      type: "category",
      label: "Look & Feel",
      collapsible: false,
      items: [
        { type: "doc", id: "docs/admin/dashboard-themes/index", label: "Dashboard Themes" },
        "docs/admin/dashboard-themes/theme-builder",
        { type: "doc", id: "docs/admin/dashboard-themes/use-custom-fonts", label: "Custom Fonts" },
        { type: "doc", id: "docs/admin/dashboard-themes/custom-css", label: "Custom CSS" },
      ],
    },

    // ===== Monitoring =====
    {
      type: "category",
      label: "Monitoring",
      collapsible: false,
      items: [
        { type: "doc", id: "docs/monitoring/index", label: "Monitoring Dashboard" },
        "docs/monitoring/usage-monitoring",
        "docs/monitoring/job-monitoring",
        "docs/monitoring/performance-monitoring",
        { type: "doc", id: "docs/monitoring/activity-logs", label: "Audit & Activity Logs" },
      ],
    },

    // ===== Billing =====
    {
      type: "category",
      label: "Billing",
      collapsible: false,
      items: [
        { type: "doc", id: "docs/billing-and-subscriptions/subscribe-to-a-plan", label: "Subscribe to a Plan" },
        { type: "doc", id: "docs/billing-and-subscriptions/manage-subscription", label: "Manage Subscription" },
        { type: "doc", id: "docs/billing-and-subscriptions/billing", label: "Invoices" },
        { type: "doc", id: "docs/billing-and-subscriptions/proration", label: "Fair Pricing Policy" },
      ],
    },

    // ===== Customer Support =====
    {
      type: "category",
      label: "Customer Support",
      collapsible: false,
      items: [
        { type: "doc", id: "docs/customer-support/support-sla", label: "Support Hours & SLA" },
        { type: "doc", id: "docs/customer-support/support-tips", label: "Support Best Practices" },
        { type: "doc", id: "docs/customer-support/training-calls", label: "Training Calls" },
        { type: "doc", id: "docs/customer-support/support-impersonation", label: "Support Access" },
        { type: "doc", id: "docs/customer-support/share-usage-data", label: "Sharing Usage Data" },
      ],
    },
  ],

  reference: [
    // Pure lookup material — language elements, function signatures, types,
    // error codes. Concepts and how-tos live in the main Docs nav under
    // "AML & AQL".
    {
      type: "doc",
      id: "reference/index",
      label: "Reference Overview",
    },
    {
      type: "category",
      label: "AML Reference",
      collapsible: false,
      items: [
        {
          type: "doc",
          id: "reference/aml/index",
          label: "Overview",
        },
        {
          type: "doc",
          id: "reference/aml/examples",
          label: "Quick Reference",
        },
        {
          type: "category",
          label: "Model",
          items: [
            "reference/aml/model",
            "reference/aml/table-model",
            "reference/aml/query-model",
            "reference/aml/field",
            "reference/aml/persistence",
          ],
        },
        {
          type: "category",
          label: "Dataset",
          items: [
            "reference/aml/dataset",
            "reference/aml/dataset-field",
            "reference/aml/pre-aggregate",
            "reference/aml/relationship",
          ],
        },
        "reference/aml/metric",
        {
          type: "category",
          label: "Dashboard",
          items: [
            "reference/aml/dashboard",
            {
              type: "category",
              label: "AML Dashboard Blocks",
              link: { type: "doc", id: "reference/aml/dashboard-blocks" },
              items: [
                "reference/aml/text-block",
                "reference/aml/viz-block",
                "reference/aml/filter-block",
                "reference/aml/date-drill-block",
              ],
            },
            "reference/aml/dashboard-interactions",
            "reference/aml/canvas-layout",
            "reference/aml/tab-layout",
            "reference/aml/theme",
          ],
        },
        "reference/aml/types",
        {
          type: "category",
          label: "Data Format",
          link: { type: "doc", id: "reference/aml/data-format" },
          items: ["reference/aml/date-format", "reference/aml/number-format"],
        },
        {
          type: "category",
          label: "Programmable Constructs",
          items: [
            "reference/aml/constant",
            "reference/aml/func",
            "reference/aml/extend",
            "reference/aml/partial",
            "reference/aml/string-interpolation",
            "reference/aml/if-else",
            "reference/aml/module",
          ],
        },
      ],
    },
    {
      type: "category",
      label: "AQL Reference",
      collapsible: false,
      items: [
        {
          type: "doc",
          id: "reference/aql/index",
          label: "Overview",
        },
        {
          type: "category",
          label: "AQL Expressions",
          link: { type: "doc", id: "reference/aql/expression" },
          items: [
            "reference/aql/table-expression",
            "reference/aql/metric-expression",
            "reference/aql/datetime-literal",
            "reference/aql/explore-expression",
            "reference/aql/aql-condition",
          ],
        },
        {
          type: "doc",
          id: "reference/aql/operator",
          label: "Operators",
        },
        {
          type: "category",
          label: "AQL Types",
          link: { type: "doc", id: "reference/aql/type-index" },
          items: [
            {
              type: "category",
              label: "Scalar Type",
              items: [
                "reference/aql/type-text",
                "reference/aql/type-number",
                "reference/aql/type-date",
                "reference/aql/type-datetime",
                "reference/aql/type-truefalse",
              ],
            },
            "reference/aql/type-table",
            "reference/aql/type-dimension",
            "reference/aql/type-field",
            "reference/aql/type-measure",
          ],
        },
        {
          type: "category",
          label: "Functions",
          link: { type: "doc", id: "reference/aql/function" },
          items: [
            {
              type: "category",
              label: "Table Functions",
              link: { type: "doc", id: "reference/aql/table-function" },
              items: [
                "reference/aql/select",
                "reference/aql/filter",
                "reference/aql/group",
                "reference/aql/unique",
                "reference/aql/top",
                "reference/aql/bottom",
              ],
            },
            {
              type: "category",
              label: "Condition Functions",
              items: ["reference/aql/where"],
            },
            "reference/aql/with_relationships",
            {
              type: "category",
              label: "LOD Functions",
              items: [
                "reference/aql/of_all",
                "reference/aql/keep",
                "reference/aql/dimensionalize",
                "reference/aql/percent_of_total",
              ],
            },
            {
              type: "category",
              label: "Time-Based Functions",
              items: [
                "reference/aql/running_total",
                "reference/aql/period_to_date",
                "reference/aql/exact_period",
                "reference/aql/relative_period",
                "reference/aql/trailing_period",
              ],
            },
            {
              type: "category",
              label: "Window Functions",
              link: { type: "doc", id: "reference/aql/window-function" },
              items: [
                {
                  type: "category",
                  label: "Ranking",
                  items: [
                    "reference/aql/rank",
                    "reference/aql/dense_rank",
                    "reference/aql/percent_rank",
                    "reference/aql/ntile",
                  ],
                },
                {
                  type: "category",
                  label: "Navigation",
                  items: [
                    "reference/aql/previous",
                    "reference/aql/next",
                  ],
                },
                {
                  type: "category",
                  label: "Position",
                  items: [
                    "reference/aql/first_value",
                    "reference/aql/last_value",
                    "reference/aql/nth_value",
                  ],
                },
                {
                  type: "category",
                  label: "Aggregates",
                  items: [
                    "reference/aql/window_sum",
                    "reference/aql/window_avg",
                    "reference/aql/window_min",
                    "reference/aql/window_max",
                    "reference/aql/window_count",
                    "reference/aql/window_stdev",
                    "reference/aql/window_stdevp",
                    "reference/aql/window_var",
                    "reference/aql/window_varp",
                  ],
                },
              ],
            },
            {
              type: "category",
              label: "Inline reference",
              items: [
                "reference/aql/aggregator-functions",
                "reference/aql/logical-functions",
                "reference/aql/math-functions",
                "reference/aql/text-functions",
                "reference/aql/ai-functions",
                "reference/aql/time-intelligence-functions",
                "reference/aql/null-and-zero-functions",
                "reference/aql/sql-passthrough-functions",
                "reference/aql/miscellaneous-functions",
              ],
            },
          ],
        },
        {
          type: "doc",
          id: "as-code/aql/aql-cheatsheet/functions",
          label: "Functions Cheatsheet",
        },
        {
          type: "doc",
          id: "as-code/aql/aql-cheatsheet/operators",
          label: "Operators Cheatsheet",
        },
        {
          type: "doc",
          id: "reference/aql/error-reference",
          label: "Error Reference",
        },
      ],
    },
  ],

  visualizations: [
    // ===== Visualization & Formatting =====
    {
      type: "category",
      label: "Visualization & Formatting",
      collapsible: false,
      items: [{ type: "doc", id: "docs/charts/index", label: "Introduction" }],
    },
    {
      type: "category",
      label: "Basic Charts",
      collapsible: false,
      items: [
        {
          type: "category",
          label: "Tables",
          collapsed: false,
          items: [
            "docs/charts/table",
            "docs/charts/pivot-table",
            "docs/charts/cohort-retention",
            "docs/charts/conversion-funnel",
            "docs/charts/metric-sheets",
          ],
        },
        {
          type: "category",
          label: "Single Value, KPI and Metrics",
          collapsed: false,
          items: ["docs/charts/metric-kpi", "docs/charts/gauge-chart"],
        },
        {
          type: "category",
          label: "Line, Bar and Other Charts",
          collapsed: false,
          items: [
            "docs/charts/line-chart",
            "docs/charts/area-chart",
            "docs/charts/bar-chart",
            "docs/charts/column-chart",
            "docs/charts/combination-chart",
            "docs/charts/pie-chart-donut-chart",
            "docs/charts/scatter-chart",
            "docs/charts/bubble-chart",
            "docs/charts/pyramid-chart-funnel-chart",
            "docs/charts/radar-chart",
            "docs/charts/word-cloud",
          ],
        },
      ],
    },

    {
      type: "category",
      label: "Maps",
      collapsible: false,
      items: [
        { type: "doc", id: "docs/charts/map", label: "Geo Map Introduction" },
        {
          type: "doc",
          id: "guides/map/create-filled-map",
          label: "Filled Map",
        },
        { type: "doc", id: "guides/map/create-point-map", label: "Point Map" },
        { type: "doc", id: "guides/map/create-heatmap", label: "Heatmap" },
        {
          type: "doc",
          id: "guides/map/create-custom-map",
          label: "Custom Map",
        },
        {
          type: "category",
          label: "Map Settings",
          items: [
            {
              type: "doc",
              id: "guides/map/improve-map-precision",
              label: "Improve Map Precision in Holistics",
            },
            {
              type: "doc",
              id: "docs/charts/map/set-default-map-view",
              label: "Set a Default Map View",
            },
            {
              type: "doc",
              id: "docs/charts/supported-location-formats",
              label: "Supported Location Formats",
            },
          ],
        },
      ],
    },

    {
      type: "category",
      label: "Dynamic Content Blocks",
      collapsible: false,
      items: [
        {
          type: "doc",
          id: "docs/charts/dynamic-content-blocks/index",
          label: "Introduction",
        },
        {
          type: "doc",
          id: "docs/charts/dynamic-content-blocks/getting-started",
          label: "Getting Started",
        },
        {
          type: "doc",
          id: "docs/charts/dynamic-content-blocks/syntax-reference",
          label: "Syntax Reference",
        },
        {
          type: "category",
          label: "Template Gallery",
          collapsed: false,
          link: {
            type: "doc",
            id: "docs/charts/dynamic-content-blocks/gallery/index",
          },
          items: [
            {
              type: "doc",
              id: "docs/charts/dynamic-content-blocks/gallery/executive-insights",
              label: "Executive Insights",
            },
            {
              type: "doc",
              id: "docs/charts/dynamic-content-blocks/gallery/dumbbell-chart",
              label: "Dumbbell Chart",
            },
            {
              type: "doc",
              id: "docs/charts/dynamic-content-blocks/gallery/product-cards",
              label: "Product Cards Grid",
            },
            {
              type: "doc",
              id: "docs/charts/dynamic-content-blocks/gallery/user-profile",
              label: "User Profile Card",
            },
            {
              type: "doc",
              id: "docs/charts/dynamic-content-blocks/gallery/control-buttons",
              label: "Control Buttons",
            },
            {
              type: "doc",
              id: "docs/charts/dynamic-content-blocks/gallery/retention-heatmap",
              label: "Retention Heatmap",
            },
            {
              type: "doc",
              id: "docs/charts/dynamic-content-blocks/gallery/metrics-tree",
              label: "Metrics Tree",
            },
            {
              type: "doc",
              id: "docs/charts/dynamic-content-blocks/gallery/calendar-heatmap",
              label: "Calendar Heatmap",
            },
          ],
        },
      ],
    },

    {
      type: "category",
      label: "Custom Charts",
      collapsible: false,
      items: [
        {
          type: "doc",
          id: "docs/charts/custom-charts/custom-charts",
          label: "Introduction",
        },
        "docs/charts/custom-charts/understand-custom-chart",
        "docs/charts/custom-charts/custom-chart-properties",
        {
          type: "category",
          label: "Custom Chart Library",
          collapsed: false,
          link: { type: "doc", id: "docs/charts/custom-charts/library/index" },
          items: [
            {
              type: "autogenerated",
              dirName: "docs/charts/custom-charts/library",
            },
          ],
        },
        {
          type: "category",
          label: "Tutorials",
          items: [
            "guides/create-custom-chart-video",
            "guides/create-custom-chart-from-vega-lite-lib",
            "guides/create-interactive-custom-charts",
          ],
        },
        {
          type: "doc",
          id: "docs/charts/custom-charts/custom-chart-tips-and-tricks",
          label: "Tips and Tricks",
        },
      ],
    },

    {
      type: "category",
      label: "Other Chart Settings",
      collapsible: false,
      items: [
        { type: "doc", id: "docs/charts/data-sort" },
        { type: "doc", id: "docs/charts/themes-and-colors" },
        { type: "doc", id: "docs/charts/customizing-chart-tooltip" },
      ],
    },
  ],

  api: [
    {
      type: "category",
      label: "Getting Started",
      collapsible: false,
      items: [
        { type: "doc", id: "api/index", label: "Introduction" },
        { type: "doc", id: "api/v2/getting-started", label: "Getting Started" },
        { type: "doc", id: "api/v2/rate-limiting", label: "Rate Limiting" },
        { type: "doc", id: "api/v2/errors", label: "Error Handling" },
        { type: "doc", id: "api/v2/faqs", label: "FAQs" },
      ],
    },
    {
      type: "category",
      label: "Tutorials",
      collapsible: false,
      items: [
        { type: "doc", id: "api/v2/get-data", label: "Export Widget Data" },
        {
          type: "doc",
          id: "api/v2/create-data-schedule",
          label: "Create Email Schedules via API",
        },
        {
          type: "doc",
          id: "api/v2/create-data-alert",
          label: "Create Data Alerts via API",
        },
        { type: "doc", id: "api/v2/query-data", label: "Query Datasets" },
      ],
    },
    {
      type: "category",
      label: "CLI",
      collapsible: false,
      link: { type: "doc", id: "docs/cli/index" },
      items: [
        { type: "doc", id: "docs/cli/index", label: "CLI Overview" },
        { type: "doc", id: "docs/cli/sync-code", label: "sync-code Command" },
        { type: "doc", id: "docs/cli/aml", label: "AML Commands" },
        { type: "doc", id: "docs/cli/dbt", label: "dbt Commands" },
      ],
    },
    {
      type: "category",
      label: "API v2",
      collapsible: false,
      items: apiV2ReferenceSidebar,
    },
    {
      type: "category",
      label: "API v1 (Deprecated)",
      collapsed: true,
      items: [
        {
          type: "doc",
          id: "api/v2/migrating-v1-to-v2",
          label: "Migrating V1 to V2",
        },
        { type: "doc", id: "api/v1/user-api", label: "V1 User API" },
        { type: "doc", id: "api/v1/group-api", label: "V1 Group API" },
        { type: "doc", id: "api/jobs", label: "Jobs API" },
        { type: "doc", id: "docs/cli/v1", label: "CLI v1" },
      ],
    },
  ],

  embedded: [
    {
      type: "category",
      label: "Getting Started",
      collapsible: false,
      items: [
        { type: "doc", id: "embedded/index" },
        { type: "doc", id: "embedded/quickstart" },
        {
          type: "link",
          label: "Demo Playground",
          href: "https://hooli.getholistics.com/",
        },
        {
          type: "category",
          label: "Single Dashboard",
          link: { type: "doc", id: "embedded/single-dashboard/index" },
          items: [
            { type: "doc", id: "embedded/single-dashboard/index" },
            { type: "doc", id: "embedded/single-dashboard/basic-settings" },
            {
              type: "doc",
              id: "embedded/single-dashboard/permission-settings",
            },
            {
              type: "doc",
              id: "embedded/single-dashboard/drill-through-embed",
            },
          ],
        },
        {
          type: "category",
          label: "Embed Portal",
          link: { type: "doc", id: "embedded/embed-portal/index" },
          items: [
            { type: "doc", id: "embedded/embed-portal/index" },
            { type: "doc", id: "embedded/embed-portal/parameters-reference" },
            { type: "doc", id: "embedded/embed-portal/permission-settings" },
          ],
        },
      ],
    },
    {
      type: "category",
      label: "Features",
      collapsible: false,
      items: [
        { type: "doc", id: "embedded/embed-portal/interactive-embedding" },
        { type: "doc", id: "embedded/self-serve-dashboards" },
        {
          type: "category",
          label: "Ask AI",
          link: { type: "doc", id: "embedded/ask-ai" },
          items: [
            { type: "doc", id: "embedded/ask-ai" },
            { type: "doc", id: "embedded/white-label-ask-ai", label: "White-label Ask AI" },
          ],
        },
        { type: "doc", id: "embedded/email-subscriptions" },
        { type: "doc", id: "embedded/customization-and-styling", },
        { type: "doc", id: "embedded/dynamic-data-sources" },
        { type: "doc", id: "embedded/embed-events" },
      ],
    },
    {
      type: "category",
      label: "Operations & Security",
      collapsible: false,
      items: [
        { type: "doc", id: "embedded/embed-workers" },
        { type: "doc", id: "embedded/multi-environment" },
        { type: "doc", id: "embedded/security", label: "Security" },
        { type: "doc", id: "embedded/identity-workspace" },
        { type: "doc", id: "embedded/manage-user-dashboards" },
      ],
    },
    {
      type: "category",
      label: "Use Cases & FAQs",
      collapsible: false,
      items: [
        { type: "doc", id: "embedded/role-based-portal-access" },
        { type: "doc", id: "embedded/saas-tiered-plans" },
        { type: "doc", id: "embedded/faqs" },
      ],
    },
  ],
};

export default sidebars;
