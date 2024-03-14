module.exports = {
  docs: [
    {
      type: "category",
      label: "The Basics",
      // link: { type: 'doc', id: 'docs/intro' },
      items: [
        "docs/intro",
        "docs/difference",
        "docs/how-holistics-works",
        "docs/how-holistics-fits-data-stack",
        "docs/key-concepts",
        "docs/product-versions",
        // 'docs/data-security',
        // 'docs/data-processing-agreement'
        // 'docs/philosophy',
      ],
    },
    {
      type: "category",
      label: "Connecting Database",
      // link: { type: 'doc', id: 'docs/connect/connect' },
      items: [
        "docs/connect/connect",
        {
          type: "category",
          label: "Direct Connection",
          link: { type: "doc", id: "docs/connect/connect-direct" },
          items: [
            "docs/connect/ip-whitelisting",
            "docs/connect/allow-remote-connections",
          ],
        },
        "docs/connect/connect-tunnel",
        "docs/connect/create-db-user",
        "docs/connect/databases-supported",
        {
          type: "category",
          label: "By DBs",
          items: [
            "docs/connect/databases/amazon-athena",
            "docs/connect/databases/azure-mssql",
            "docs/connect/databases/bigquery",
            "docs/connect/databases/databricks",
            "docs/connect/databases/snowflake",
            "docs/connect/databases/sql-server",
          ],
        },
        {
          type: "category",
          label: "Advanced Settings",

          items: ["docs/connect/query-timeout"],
        },
        "docs/connect/dont-have-sql-database",
        // 'docs/data-source-management',
        // 'docs/connection-timeout-setting',
        // {
        //   type: 'category',
        //   label: 'Integrations',
        //   items: [
        //     'docs/integrations',
        //     // 'docs/google-analytics-setup',
        //     'docs/csv-setup',
        //     'docs/google-spreadsheets-setup',
        //     // 'docs/pipedrive-setup',
        //     'docs/mongodb-setup',
        //     // 'docs/facebook-ads-setup',
        //   ]
        // },
      ],
    },
    {
      type: "category",
      label: "Building Data Models",
      // link: { type: 'doc', id: 'docs/modeling/intro' },
      items: [
        "docs/modeling/intro",
        "docs/data-model",
        {
          type: "category",
          label: "Types of Data Models ",
          items: [
            "docs/table-models",
            "docs/import-models",
            "docs/transform-models",
          ],
        },
        // 'docs/model-dependency',
        "docs/data-types",
        "docs/model-fields",
        "docs/relationships",
        "docs/storage-settings",
        "docs/add-metadata",

        //'docs/persist-model',
      ],
    },
    {
      type: "category",
      label: "Exploring Data",
      // link: { type: 'doc', id: 'docs/how-data-exploration-works' },
      items: [
        "docs/how-data-exploration-works",
        {
          type: "category",
          label: "Dataset Concept",
          link: { type: "doc", id: "docs/datasets" },
          items: [
            "docs/relationships-in-dataset",
            "docs/data-exploration-actions",
          ],
        },
        "docs/business-calculation",
        // 'docs/explore-data',
        "docs/query-editor",
        "docs/filter-with-condition-group"
        // 'docs/widgets',
      ],
    },
    {
      type: "category",
      label: "Working with Dashboard",
      // link: { type: 'doc', id: 'docs/dashboard-intro' },
      items: [
        "docs/dashboard-intro",
        // 'docs/reporting',
        // 'docs/dashboards',
        {
          type: "category",
          label: "Dashboard Widgets",
          items: ["docs/widget-types", "docs/add-widget"],
        },
        {
          type: "category",
          label: "Working with Filters",
          // link: { type: 'doc', id: 'docs/filters/index' },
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
              ],
            },
            "docs/top-bottom-n-filter",
            "docs/filters/parent-child",
            "docs/filters/show-row-no-data-applying-filter",
          ],
        },
        "docs/dashboard-period-comparison",
        "docs/interact-with-dashboard",
        "docs/cross-filtering",
        "docs/drill-through",
        "docs/date-drills",
        'docs/dashboards/disable-dashboard-autorun',
        "docs/dashboard-faqs",
        // {
        //   type: 'category',
        //   label: 'Interact with the Dashboard',
        //   items: [
        //     'docs/create-dashboard',
        //     'docs/add-dashboard-filters',
        //     'docs/export-dashboard',
        //     'docs/share-dashboard',
        //     'docs/other-dashboard-option',
        //   ],
        // },

        // 'docs/annotations',
        // 'docs/commenting-on-reports-and-dashboards',
      ],
    },
    {
      type: "category",
      label: "Sharing Data Externally",
      // link: { type: 'doc', id: 'docs/delivery/export-data' },
      items: [
        "docs/delivery/export-data",
        {
          type: "category",
          label: "Scheduled Deliveries",
          link: {
            type: 'generated-index',
            // title: 'Docusaurus Guides',
            // description: 'Learn about the most important Docusaurus concepts!',
            slug: '/docs/scheduled-deliveries',
          },
          items: [
            "docs/delivery/email-schedules",
            "docs/delivery/sftp-schedules",
            "docs/delivery/slack-schedules",
            "docs/delivery/google-sheets",
            "docs/delivery/azure-blob-schedules",
            "docs/delivery/notify-failed-deliveries",
          ],
        },
        "docs/delivery/shareable-links",
        "docs/delivery/data-alert",
        "docs/delivery/webhook",
      ],
    },
    {
      type: "category",
      label: "Advanced Modeling",
      items: [
        {
          type: "category",
          label: "Holistics Expression",
          // link: { type: 'doc', id: 'docs/expression/intro' },
          items: [
            "docs/expression/intro",
            "docs/expression/aggregator-functions",
            "docs/expression/logical-functions",
            "docs/expression/functions-that-handle-null-or-zero-value",
            // 'docs/expression/filter-functions',
            "docs/expression/time-intelligence-functions",
          ],
        },
        "docs/modeling/query-syntax",
        "docs/modeling/non-additive-measures",
        "guides/handle-nested-json",
        "docs/how-holistics-handles-joins",
      ],
    },
    {
      type: "category",
      label: "Visualizations & Formatting",
      link: { type: "doc", id: "docs/visualizations" },
      items: [
        {
          type: "category",
          label: "Basic Charts",
          items: [
            "docs/charts/table",
            "docs/charts/pivot-table",
            "docs/charts/line-chart",
            "docs/charts/area-chart",
            "docs/charts/bar-chart",
            "docs/charts/column-chart",
            "docs/charts/pie-chart-donut-chart",
            "docs/charts/pyramid-chart-funnel-chart",
            "docs/charts/scatter-chart",
            "docs/charts/bubble-chart",
            "docs/charts/combination-chart",
          ],
        },
        {
          type: "category",
          label: "Advanced Charts",
          items: [
            "docs/charts/cohort-retention",
            "docs/charts/conversion-funnel",
            "docs/charts/gauge-chart",

            "docs/charts/metric-kpi",
            "docs/charts/metric-sheets",
            "docs/charts/radar-chart",
            "docs/charts/word-cloud",
          ],
        },
        {
          type: "category",
          label: "Geo Map",
          items: [
            "docs/charts/map",
            "guides/map/create-filled-map",
            "guides/map/create-point-map",
            "guides/map/create-custom-map",
            "guides/map/create-heatmap",
            "guides/map/improve-map-precision",
            "docs/supported-location-formats",
          ],
        },
        "docs/reporting/period-comparison",
        "docs/running-total",
        {
          type: "category",
          label: "Custom Charts",
          items: [
            "docs/charts/custom-charts",
            "docs/charts/custom-chart-properties",
            {
              type: "category",
              label: "Custom Chart tutorials",
              items: [
                "guides/create-custom-chart-from-vega-lite-lib",
                "docs/create-interactive-custom-charts",
              ],
            },
            "docs/custom-chart-tips-and-tricks",
          ],
        },

        // {
        //   label: 'Working with Geo Maps',
        //   type: 'category',
        //   items: [
        //     'guides/map/create-filled-map',
        //     'guides/map/create-point-map',
        //     'guides/map/create-custom-map',
        //     'guides/map/create-heatmap',
        //     'guides/map/improve-map-precision',
        //   ],
        // },
        {
          label: "Formatting your Data",
          type: "category",
          items: ["docs/data-format"],
        },
        "docs/data-sort",
        "docs/themes-and-colors",
      ],
    },
    {
      type: "category",
      label: "Working with Date and Time",
      // link: { type: 'doc', id: 'dates-and-times' },
      items: [
        "docs/datetimes/timezones",
        "docs/datetimes/database-setup-for-timezones",
        "docs/datetimes/relative-dates",
        "docs/datetimes/week-start-day",
      ],
    },
    {
      type: "category",
      label: "Data Access Control",
      // link: { type: 'doc', id: 'docs/permission-system' },
      items: [
        "docs/permission-system",
        "docs/user-types",
        "docs/user-attributes",
        "docs/workspaces",
        "docs/access-control/row-level-permission",
        "docs/access-control/column-level-permission",
        "docs/access-control/date-based-access-control",
        "docs/restrict-access-by-ip",
      ],
    },
    {
      type: "category",
      label: "Embedded Analytics",
      // link: { type: 'doc', id: 'docs/embedded-analytics/index' },
      items: [
        "docs/embedded-analytics/index",
        "docs/embedded-analytics/permission-settings",
        "docs/embedded-analytics/filter-display-settings",
        "docs/embedded-analytics/other-configurations",
        "docs/embedded-analytics/drill-through-embed",
        "docs/embedded-analytics/integrate-into-application",
        "docs/embedded-analytics/security",
        "docs/embedded-analytics/faqs",
        "docs/how-to-embed-your-holistics-dashboard",
        "docs/embedded-analytics/embed-workers",
      ],
    },
    {
      type: "category",
      label: "2.0 to 3.0 Migration",
      items: [
        "docs/migrate-to-v3/intro",
        "faqs/holistics-2.7",
        "docs/check-product-version",
      ],
    },
    {
      type: "category",
      label: "Internal Mechanism",
      items: [
        "docs/data-centers",
        "docs/data-caching",
        {
          type: "category",
          label: "Job Queues and Workers",
          items: [
            {
              type: 'doc',
              label: 'Overview',
              id: 'docs/job-queues-and-workers',
            },
            {
              type: 'ref',
              label: 'Monitoring',
              id: 'docs/job-monitoring',
            },
            {
              type: 'doc',
              label: 'Job Controls',
              id: 'docs/jobs/job-controls',
            },
            {
              type: 'doc',
              label: 'Job De-duplication',
              id: 'docs/jobs/job-deduplication',
            },
            {
              type: 'ref',
              label: 'Optimizations Guide',
              id: 'guides/performance/optimizations',
            },
            // "docs/job-queue-optimization",
          ],
        },
        // 'docs/concurrent-workers',
        // 'docs/job-queue-management',
      ],
    },
    {
      type: "category",
      label: "Billing & Subscriptions",
      // link: { type: 'doc', id: 'docs/billing-and-subscriptions/subscribe-to-a-plan' },
      items: [
        "docs/billing-and-subscriptions/subscribe-to-a-plan",
        "docs/billing-and-subscriptions/manage-subscription",
        "docs/billing-and-subscriptions/billing",
      ],
    },
    {
      type: "category",
      label: "Administration Settings",
      // link: { type: 'doc', id: 'docs/settings' },
      items: [
        "docs/settings",
        // 'docs/data-centers',
        // 'docs/data-caching',
        // 'docs/concurrent-workers',
        // 'docs/job-queue-management',
        "docs/user-management",
        {
          type: "category",
          label: "User Authentication",
          // link: { type: 'doc', id: 'docs/user-authentication' },
          items: [
            "docs/user-authentication",
            {
              type: "category",
              label: "SAML/SSO Authentication",
              // link: { type: 'doc', id: 'docs/user-authentication' },
              items: [
                "docs/sso-config",
                "docs/okta-setup",
                "docs/azure-active-directory",
              ],
            },
          ],
        },
        {
          type: "category",
          label: "Monitoring",
          // link: { type: 'doc', id: 'docs/user-authentication' },
          items: [
            "docs/monitoring-dashboard-intro",
            "docs/activity-logs",
            "docs/job-monitoring",
            "docs/usage-monitoring",
          ],
        },
        "docs/impersonation-mode",
        "docs/data-source-management",
        "docs/enterprise-features",
        "docs/default-configurations",
        "docs/account-setting",
      ],
    },
    {
      type: "category",
      label: "Customer Support",
      // link: { type: 'doc', id: 'docs/support-sla' },
      items: [
        "docs/customer-support/support-sla",
        "docs/customer-support/support-tips",
        "docs/customer-support/support-impersonation",
        "docs/customer-support/training-calls",
        "docs/customer-support/share-usage-data",
        "docs/data-retention-period",
      ],
    },
    {
      type: "category",
      label: "Security & Compliance",

      // link: { type: 'doc', id: 'docs/security-and-compliance' },

      items: [
        "docs/security-and-compliance",
        "docs/data-security",
        "docs/gdpr",
        "docs/data-processing-agreement",
        "docs/privacy-policy",
        "docs/terms-of-service",
        "docs/responsible-disclosure",
      ],
    },
  ],
  v4: [
    {
      type: "category",
      label: "About Holistics 4.0",
      items: [
        "as-code/intro",
        "as-code/3.0-vs-4.0",
        "as-code/3.0-to-4.0-migration",
      ],
    },
    {
      type: "category",
      label: "Development Workflow",
      items: [
        "as-code/get-started",
        "as-code/development/project",
        "as-code/development/dev-prod-mode",
        "as-code/refresh-model",
        "as-code/reporting-validation",
        "as-code/development/index-aml-file",
        "as-code/query-parameters",
        "as-code/dataset-view",
        "as-code/development/version-restore"
      ],
    },
    {
      type: "category",
      label: "Git Version Control",
      items: [
        "as-code/git-version-control/index",
        "as-code/git-version-control/external-git",
      ],
    },
    {
      type: "category",
      label: "dbt Integration",
      items: [
        "as-code/dbt-integration/index",
        "as-code/dbt-integration/core",
        "as-code/dbt-integration/cloud",
      ],
    },
    {
      type: "category",
      label: "Canvas Dashboard",
      link: { type: "doc", id: "as-code/canvas-dashboard/index" },
      items: [
       "as-code/canvas-dashboard/working-with-canvas",
       "as-code/canvas-dashboard/reusable-components", 
      ]
    },
    {
      type: "category",
      label: "How-to",
      items: [
        "as-code/guides/aql-percent-of-total",
        "as-code/guides/aql-cohort-analysis",
        "as-code/guides/aql-customer-order-frequency",
        "as-code/guides/aql-cumulative-metrics",
        "as-code/guides/aql-rank",
        "as-code/guides/aql-cross-model-calculation",
        "as-code/guides/aql-multi-relationships",
        "as-code/guides/aql-nested-aggregation",
        "as-code/guides/aql-semi-additive-calculation",
        "as-code/guides/aql-period-comparison",
        "as-code/guides/aql-moving-average",
      ],
    },
    {
      type: "category",
      label: "AMQL Reference",
      items: [
        "as-code/amql/index",
        "as-code/amql/design-principles",
        {
          type: "category",
          label: "AML",

          link: { type: "doc", id: "as-code/aml-quick-reference" },
          items: [
            {
              type: "category",
              label: "AML Data Model",
              link: { type: "doc", id: "as-code/aml/model" },
              items: [
                // 'docs/as-code/aml/model',
                "as-code/aml/table-model",
                "as-code/aml/query-model",
              ],
            },
            "as-code/aml/field",
            "as-code/aml/dataset",
            "as-code/aml/relationship",
            "as-code/persistence",
            "as-code/aml/module",
            {
              type: "category",
              label: "AML Data Format",
              link: { type: "doc", id: "as-code/data-format" },
              items: ["as-code/date-format", "as-code/number-format"],
            },
          ],
        },
        {
          type: "category",
          label: "AQL",
          link: { type: "doc", id: "as-code/amql/aql-expr" },
          items: [
            // Cheatsheet,
            {
              type: "category",
              label: "Getting Started",
              link: { type: "doc", id: "as-code/amql/aql-getting-started" },
              items: [
                "as-code/amql/enabling-aql",
                "as-code/amql/defining-aql",
                "as-code/amql/aql-learn-in-30-minutes",
              ],
            },
            {
              type: "category",
              label: "Learning AQL",
              link: { type: "doc", id: "as-code/amql/aql-learning" },
              items: [
                "as-code/amql/aql-basic-modeling",
                {
                  type: "category",
                  label: "AQL Metrics",
                  link: { type: "doc", id: "as-code/amql/aql-metric" },
                  items: [
                    "as-code/amql/what-is-a-metric",
                    "as-code/amql/creating-using-metrics",
                    "as-code/amql/metrics-by-example",
                    "as-code/amql/aql-concepts-context",
                    "as-code/amql/level-of-detail",
                  ],
                },
              ],
            },
            {
              type: "category",
              label: "Concepts",
              link: { type: "doc", id: "as-code/amql/aql-concepts" },
              items: [
                "as-code/amql/aql-concepts-row",
                "as-code/amql/cross-model-reference",
                "as-code/amql/aql-concepts-grouping",
              ],
            },
            {
              type: "category",
              label: "AQL Expressions",
              link: { type: "doc", id: "as-code/reference/expression" },
              items: [
                "as-code/reference/table-expression",
                "as-code/reference/metric-expression",
                "as-code/reference/datetime-literal",
                "as-code/reference/explore-expression",
              ],
            },
            {
              type: "category",
              label: "AQL Functions",
              link: { type: "doc", id: "as-code/reference/function" },
              items: [
                {
                  type: "category",
                  label: "Table Functions",
                  link: { type: "doc", id: "as-code/reference/table-function" },
                  items: [
                    "as-code/reference/select",
                    "as-code/reference/filter",
                    "as-code/reference/group",
                    "as-code/reference/unique",
                    "as-code/reference/top",
                  ],
                },
                {
                  type: "category",
                  label: "Metric Functions",
                  link: {
                    type: "doc",
                    id: "as-code/reference/metric-function",
                  },
                  items: [
                    {
                      type: "category",
                      label: "Condition Functions",
                      items: [
                        "as-code/reference/where",
                        "as-code/reference/where-vs-filter",
                      ],
                    },
                    {
                      type: "category",
                      label: "Relationship Functions",
                      items: ["as-code/reference/with-relationships"],
                    },
                    {
                      type: "category",
                      label: "LOD Functions",
                      items: [
                        "as-code/reference/exclude",
                        // 'as-code/reference/keep', // Not publish for now
                        "as-code/reference/exact-grains",
                        // 'as-code/reference/eval',
                      ],
                    },
                    {
                      type: "category",
                      label: "Window Functions",
                      items: [
                        "as-code/reference/running-total",
                        "as-code/reference/exact-period",
                        "as-code/reference/relative-period",
                        "as-code/reference/rank",
                        "as-code/reference/dense_rank",
                        "as-code/reference/period-to-date",
                        "as-code/reference/trailing_period",
                      ],
                    },
                  ],
                },
                "as-code/reference/aggregator-functions",
                "as-code/reference/logical-functions",
                "as-code/reference/time-intelligence-functions",
                "as-code/reference/null-and-zero-functions",
              ],
            },
            "as-code/reference/operator",
            "as-code/reference/pipe",
            {
              type: "category",
              label: "AQL Types",
              link: { type: "doc", id: "as-code/reference/type-index" },
              items: [
                {
                  type: "category",
                  label: "Scalar Type",
                  items: [
                    "as-code/reference/type-text",
                    "as-code/reference/type-number",
                    "as-code/reference/type-date",
                    "as-code/reference/type-datetime",
                    "as-code/reference/type-truefalse",
                  ],
                },
                "as-code/reference/type-table",
                {
                  type: "category",
                  label: "Field Type",
                  link: { type: "doc", id: "as-code/reference/type-field" },
                  items: [
                    "as-code/reference/type-dimension",
                    "as-code/reference/type-measure",
                  ],
                },
              ],
            },
            "as-code/reference/aql-error",
          ],
        },
      ],
    },
    

    // {
    //   type: 'category',
    //   label: 'Language References',
    //   // link: { type: 'doc', id: 'docs/as-code/aml-quick-reference' },
    //   items: [
    //   ],
    // },
    // {
    //   type: 'category',
    //   label: 'Concepts & References',
    //   collapsed: false,
    //   items: [
    //     {
    //       type: 'category',
    //       label: 'Data Model',
    //       link: { type: 'doc', id: 'docs/as-code/aml/model' },
    //       items: [
    //         // 'docs/as-code/aml/model',
    //         'docs/as-code/aml/table-model',
    //         'docs/as-code/aml/query-model',
    //       ]
    //     },
    //     'docs/as-code/aml/field',
    //     {
    //       type: 'category',
    //       label: 'Data Format',
    //       items: [
    //         'docs/as-code/data-format',
    //         'docs/as-code/date-format',
    //         'docs/as-code/number-format',
    //       ]
    //     },
    //     'docs/as-code/aml/dataset',
    //     'docs/as-code/aml/relationship',
    //     'docs/as-code/persistence',
    //     'docs/as-code/aml/module',
    //   ],
    // },
  ],
  guides: [
    {
      label: "Introduction",
      type: "category",
      items: [
        "guides/intro",
        // 'guides/intro',
        // 'docs/for-data-teams',
        // 'docs/for-business-teams',
      ],
    },
    {
      type: "category",
      label: "Walkthrough Tutorial",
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
          ],
        },
        {
          type: "category",
          label: "Develop a Dashboard",
          items: [
            "tutorials/create-a-dashboard",
            "tutorials/add-widgets",
            "tutorials/add-filters",
            "tutorials/interact-dashboard",
            "tutorials/use-drill-through",
            "tutorials/schedule-dashboard",
            "tutorials/transform-data",
          ],
        },
      ],
    },
    {
      type: "category",
      label: "Best Practices",
      items: [
        {
          type: "category",
          label: "Modeling best practices",
          link: { type: "doc", id: "best-practices/modeling/intro" },
          items: [
            "best-practices/modeling/use-base-model-relationship",
            "best-practices/modeling/write-transform",
            "best-practices/modeling/meaning-name",
            "best-practices/modeling/organize-model",
            "best-practices/modeling/use-syntax",
            "guides/using-date-dim-model",
          ],
        },
        {
          type: "category",
          label: "Reporting best practices",
          link: {
            type: "doc",
            id: "guides/optimize-holistics-reporting-performance",
          },
          items: [
            "guides/optimize-holistics-reporting-performance",
            "docs/report-performance",
            // "docs/job-queue-optimization",
            "docs/investigate-and-troubleshoot-dw-issues",
          ],
        },
        {
          type: "category",
          label: "Dataset best practices",
          // link: { type: 'doc', id: 'docs/how-data-exploration-works' },
          items: ["guides/dataset-best-practices"],
        },
        {
          type: "category",
          label: "Dashboard best practices",
          // link: { type: 'doc', id: 'guides/optimize-holistics-reporting-performance' },
          items: ["best-practices/dashboard"],
        },
      ],
    },
    {
      label: "Reporting",
      type: "category",
      collapsed: false,
      items: [
        "guides/extract-subfields-from-datetime-value",
        "guides/how-to-rename-field",
        "guides/filter-by-measure",
        "guides/build-period-comparison-metrics",
        "guides/join-tables",
        "guides/cohort-retention-report",
        "guides/running-total-report",
        "guides/setting-goal-metric-in-holistics",
        "guides/calculate-percent-of-total",
        "guides/point-in-time-report",
      ],
    },
    // {
    //   label: 'Model Data',
    //   type: 'category',
    //   items: [
    //     // 'guides/what-is-data-modeling',
    //     // 'guides/add-metadata-on-top-of-physical-tables',
    //     // 'guides/add-and-manage-your-model-relationships',
    //     // 'guides/add-custom-dimensions-and-measures', TODO: Review and use this content
    //     // 'guides/data-models',
    //     // 'guides/datasets',
    //   ],
    // },
    // {
    //   type: 'category',
    //   label: 'Explore and Visualize data',
    //   items: [
    //     // 'guides/use-datasets-to-explore-data',
    //     // 'guides/filter-data-in-a-dashboard',
    //     // 'guides/interact-with-dashboard',
    //   ],
    // },
    // // {
    // //   type: 'category',
    // //   label: 'Publish and Share Data',
    // //   items: [
    // //     // 'guides/user-access',
    // //     // 'guides/export-dashboards',
    // //     // 'guides/schedule-reports-and-dashboards', TODO: can review this one.
    // //   ]
    // // },
    {
      type: "category",
      label: "Combining Data",
      items: [
        // 'guides/connect-to-data-warehouse',
        // 'guides/third-party-models',
        "guides/consolidate-data-from-different-sources",
        "guides/import-data-from-google-sheet",
        // 'docs/google-analytics-setup'
      ],
    },
    {
      label: "Working with NoSQL data",
      type: "category",
      items: [
        "guides/mongodb-reporting",
        "guides/handle-nested-json",
        // 'guides/how-to-work-with-pipedrives-custom-fields',
      ],
    },
    //{
    //label: 'Modeling Best Practices',
    //type: 'category',
    //items: [
    //'guides/using-date-dim-model',
    // 'guides/get-data-via-api',
    //],
    //},
    {
      type: "category",
      label: "Spinning up DBs",
      items: ["guides/setup-db/bigquery", "guides/setup-db/google-cloud-sql"],
    },
    "guides/using-user-attributes-in-aml",
    {
      type: "category",
      label: "Support",
      items: [
        'guides/jobs/slow-jobs-support',
      ],
    },
    {
      type: "category",
      label: "Performance",
      items: [
        'guides/performance/optimizations',
      ],
    },
    {
      label: "FAQs",
      type: "category",
      items: [
        "faqs/intro",
        // 'faqs/billing-and-subscriptions',
        "faqs/create-reports-from-sql",
        "faqs/fan-out-issue",
        "faqs/troubleshoot-modeling",
        "faqs/troubleshoot-reporting",
        "faqs/view-options",
        {
          label: "Looker",
          type: "category",
          items: ["faqs/migrate-from-looker-faq"],
        },
        {
          label: "MySQL",
          type: "category",
          items: ["faqs/unicode-character-display-error-with-mysql"],
        },
        {
          label: "BigQuery",
          type: "category",
          items: [
            "faqs/bigquery-too-many-subqueries-query-too-complex",
            "faqs/bigquery-date-sharded-table",
            "faqs/bigquery-datetime-partition-handling",
            "faqs/handle-record-type-in-bigquery",
          ],
        },
        {
          label: "Snowflake",
          type: "category",
          items: ["faqs/snowflake-query-multiple-databases"],
        },
        {
          label: "PostgreSQL",
          type: "category",
          items: [
            "faqs/postgresql-cancelling-statement-conflict-recovery",
            "faqs/postgresql-use-materialized-views",
          ],
        },
        {
          label: "Redshift",
          type: "category",
          items: ["faqs/redshift-avg-function-rounds-results"],
        },

        {
          label: "Airflow",
          type: "category",
          items: ["faqs/flow-based-scheduling-with-airflow"],
        },
        // {
        //   label: 'Qubole',
        //   type: 'category',
        //   items: ['faqs/quobe-query-errors'],
        // },
        {
          label: "Google Spreadsheets",
          type: "category",
          items: ["faqs/error-when-working-with-google-spreadsheet"],
        },
        {
          label: "Presto",
          type: "category",
          items: ["faqs/catalogue-must-be-specified-error-with-presto"],
        },
        {
          label: "Clickhouse",
          type: "category",
          items: ["faqs/clickhouse-limitations"],
        },
      ],
    },
  ],
  api: [
    // {
    //   type: 'category',
    //   collapsed: false,
    //   label: 'API v1',
    //   items: [
    //     'api/jobs',
    //   ]
    // },
    //
    // 'docs/holistics-cli',
    {
      type: "link",
      label: "API V2 Docs",
      href: "/api",
    },
    {
      type: "category",
      label: "API V1 Docs (Deprecated)",
      items: [
        "api/index",
        "api/v2/migrating-v1-to-v2",
        "api/v1/user-api",
        "api/v1/group-api",
      ],
    },
    
  ],
};
