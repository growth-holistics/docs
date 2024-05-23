module.exports = {
  docs: [
    // ===== Welcome =====
    { type: "html", value: "<b>Welcome to Holistics<b>", className: "title"},
    {type: "doc", id: "docs/intro"},
    {type: "doc", id: "docs/philosophy"},
    {
      type: "category",
      label: "How Holistics works",
      items: [
        "docs/how-holistics-works",
        "docs/difference",
        "docs/how-holistics-fits-data-stack",
      ],
    },
    {
      type: "category",
      label: "Product Versions",
      items: [
        {type: "doc", id: "docs/product-versions", label: "All Product Versions"},
        "docs/check-product-version",
        "as-code/3.0-vs-4.0",
        "as-code/3.0-to-4.0-migration",
      ]
    },

    // ===== Getting Started =====
    {type: "html", value: "<b>Getting Started<b>", className: "title",},
    {type: "doc", id: "docs/key-concepts"},
    {type: "doc", id: "as-code/get-started", label: "Quick Start"}, 

    // ===== Analytics Development =====
    {type: "html", value: "<b>Analytics Development<b>", className: "title",},
    {
      type: "category",
      label: "Connecting Database",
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
      ],
    },
    {
      type: "category",
      label: "Build Data Models",
      items: [
        "docs/modeling/intro",
        "docs/data-model",
        "docs/table-models",
        {
          type: "category",
          label: "Query Model",
          link: { type: 'doc', id: 'docs/query-models' },
          items: [
            "as-code/query-parameters",
          ],
        },
        "docs/add-metadata",
        "docs/model-fields",
        "docs/relationships",
        "docs/data-types",
        //'docs/persist-model',
        "as-code/refresh-model",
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
      ],
    },
    {
      type: "category",
      label: "Build Datasets",
      items: [
        {type: "doc", label: "Datasets Basics", id: "docs/datasets"},
        "as-code/aml/dataset",
        "docs/relationships-in-dataset",
        "as-code/dataset-view",
        "as-code/pre-aggregation",
      ],
    },
    {type: "doc", id: "as-code/reporting-validation", label: "Validate Reports"},
    {type: "doc", id: "as-code/development/dev-prod-mode", label: "Code Deployment"},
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
      label: "Advanced Topics",
      items: [
        "as-code/development/project",
        // "as-code/development/index-aml-file",
      ],
    },


    // ===== Version Control =====
    {type: "html", value: "<b>Version Control<b>", className: "title",},
    {type: "doc", id: "as-code/git-version-control/index", label: "Version Control with Git"},
    "as-code/git-version-control/branch-management",
    "as-code/git-version-control/version-restore",
    "as-code/git-version-control/resolve-merge-conflicts",
    "as-code/git-version-control/external-git",
    "as-code/git-version-control/code-review",
    // Git basic?
    
    // ===== Data Exploration =====
    {type: "html", value: "<b>Data Exploration<b>", className: "title"},
    {
      type: "category", 
      link: {type: "doc", id: "docs/data-exploration-actions",},
      label: "Explore with Dataset",
      items: [
        "docs/business-calculation"
      ]
    },
    {type: "doc", label: "Explore with SQL", id: "docs/query-editor"},
    {type: "doc", label: "Explore with AQL", id: "as-code/amql/aql-getting-started"},
    
    // ===== Reporting =====
    {type: "html", value: "<b>Reporting<b>", className: "title"},
    {
      type: "category",
      label: "Dashboard Basics",
      items: [
        {
          type: "category",
          label: "Dashboard Overview",
          items: [
            "docs/dashboard-intro",
            "docs/widget-types", 
            "docs/add-widget",
            "docs/interact-with-dashboard",
          ],
        },
        "docs/drill-through",
        "docs/date-drills",
        'docs/dashboards/disable-dashboard-autorun'
      ],
    },
    {
      type: "category",
      label: "Canvas Dashboard (Beta)",
      items: [
       "as-code/canvas-dashboard/intro-canvas-dashboard",
       "as-code/canvas-dashboard/create-edit-canvas-dashboard",
       "as-code/canvas-dashboard/interact-with-canvas-dashboard",
       "as-code/canvas-dashboard/page-themes",
       "as-code/canvas-dashboard/reusable-components",
       "as-code/canvas-dashboard/build-similar-dashboards"
      ]
    },
    {
      type: "category",
      label: "Working with Filters",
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
        "docs/cross-filtering",
        "docs/filters/show-row-no-data-applying-filter",
        "docs/filter-with-condition-group",
        "docs/url-parameters",
      ],
    },
    {type: "doc", id: "docs/data-format"},
    {
      type: "category",
      label: "Analytics Use Cases",
      items: [
        "docs/reporting/period-comparison",
        "docs/dashboard-period-comparison",
        "docs/running-total",
        "docs/trend-line",
        "docs/reference-line",
      ],
    },
    {
      type: "category",
      label: "Dealing with Date and Time",
      items: [
        "docs/datetimes/timezones",
        "docs/datetimes/database-setup-for-timezones",
        "docs/datetimes/relative-dates",
        "docs/datetimes/week-start-day",
      ],
    },
    { type: "doc", id: "docs/data-caching" },
    { type: "doc", id: "docs/actions" },

    // ===== Data Delivery =====
    {type: "html", value: "<b>Data Delivery<b>", className: "title"},
    {type: "doc", id: "docs/delivery/export-data",},
    {
      type: "category",
      label: "Sharing Destinations",
      link: {
        type: 'generated-index',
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
    {type: "doc", id: "docs/delivery/shareable-links",},
    {type: "doc", id: "docs/delivery/data-alert",},
    {type: "doc", id: "docs/delivery/webhook",},

    // ===== Embedded Analytics =====
    {type: "html", value: "<b>Embedded Analytics<b>", className: "title"},
    {type: "doc", id: "docs/embedded-analytics/index", label: "Introduction"},
    {
      type: "category", 
      label: "How-tos",
      items: [
        {type: "doc", id: "docs/how-to-embed-your-holistics-dashboard",},
        {type: "doc", id: "docs/embedded-analytics/integrate-into-application",},
        {type: "doc", id: "docs/embedded-analytics/drill-through-embed",},
        ]
    },
    {
      type: "category",
      label: "Settings",
      items: [
        {type: "doc", id: "docs/embedded-analytics/other-configurations",},
        {type: "doc", id: "docs/embedded-analytics/permission-settings",},
        {type: "doc", id: "docs/embedded-analytics/filter-display-settings",},
      ]
    },
    {type: "doc", id: "docs/embedded-analytics/security",},
    {type: "doc", id: "docs/embedded-analytics/embed-workers",},
    {type: "doc", id: "docs/embedded-analytics/faqs",},

    // ===== Management =====
    {type: "html", value: "<b>Management<b>", className: "title"},
    {
      type: "category",
      label: "Data Access Control",
      link: {
        type: 'generated-index',
        slug: '/docs/data-access-control',
      },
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
    {
      type: "category",
      label: "Administration Settings",
      items: [
        "docs/settings",
        "docs/user-management",
        {
          type: "category",
          label: "User Authentication",
          items: [
            "docs/user-authentication",
            {
              type: "category",
              label: "SAML/SSO Authentication",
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
      label: "Billing & Subscriptions",
      // link: { type: 'doc', id: 'docs/billing-and-subscriptions/subscribe-to-a-plan' },
      items: [
        "docs/billing-and-subscriptions/subscribe-to-a-plan",
        "docs/billing-and-subscriptions/manage-subscription",
        "docs/billing-and-subscriptions/billing",
        "docs/billing-and-subscriptions/proration",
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
    {type: "doc", id: "docs/data-centers"},
    // {
    //   type: "category",
    //   label: "Internal Mechanism",
    //   items: [
        // "docs/data-centers",
        // 'docs/concurrent-workers',
        // 'docs/job-queue-management',
    //   ],
    // },
  ],
  visualizations: [
    // ===== Visualization & Formatting =====
    {type: "html", value: "<b>Holisitics Visualizations<b>", className: "title"},
    {type: "doc", id: "docs/charts/index", label: "Introduction"},

    {type: "html", value: "<b>Basic Visualizations<b>", className: "title"},
    {
      type: "category", 
      label: "Table-like Visualizations", 
      items: [
        "docs/charts/table",
        "docs/charts/pivot-table",
        "docs/charts/cohort-retention",
        "docs/charts/conversion-funnel",
        "docs/charts/metric-sheets",
      ]
    },
    {
      type: "category", 
      label: "Single-metric Visualizations",
      items: [
        "docs/charts/metric-kpi",
        "docs/charts/gauge-chart",
      ]
    }, 
    {
      type: "category",
      label: "Shapes",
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
      ]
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
        "docs/charts/supported-location-formats",
      ],
    },

    // ===== Custom Charts =====
    {type: "html", value: "<b>Custom Charts<b>", className: "title"},
    {type: "doc", id: "docs/charts/custom-charts/custom-charts", label: "Introduction"},
    "docs/charts/custom-charts/understand-custom-chart",
    "docs/charts/custom-charts/custom-chart-properties",
    {
      type: "category",
      label: "Custom Chart Library",
      link: {type: "doc", id: "docs/charts/custom-charts/library/intro",},
      items: [
        {type: "doc", id: "docs/charts/custom-charts/library/intro", label: "Introduction"},
        "docs/charts/custom-charts/library/bar-chart-with-average-line",
        "docs/charts/custom-charts/library/bar-chart-with-running-average-line",
        "docs/charts/custom-charts/library/box-plot",
        "docs/charts/custom-charts/library/bubble-chart",
        "docs/charts/custom-charts/library/candlestick-chart",
        "docs/charts/custom-charts/library/error-bar",
        "docs/charts/custom-charts/library/histogram",
        "docs/charts/custom-charts/library/sankey-chart",
        "docs/charts/custom-charts/library/table-heatmap",
        "docs/charts/custom-charts/library/treemap",
        "docs/charts/custom-charts/library/trellis-chart",
        "docs/charts/custom-charts/library/waterfall-chart",
      ]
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
    {type: "doc", id: "docs/charts/custom-charts/custom-chart-tips-and-tricks", label: "Tips and Tricks"},


    // ===== Other settings =====
    {type: "html", value: "<b>Other settings<b>", className: "title"},
    {type: "doc", id: "docs/charts/data-sort",},
    {type: "doc", id: "docs/charts/themes-and-colors",},
    {type: "doc", id: "docs/charts/customizing-chart-tooltip",},
  ],

  v4: [
    
    {
      type: "category",
      collapsed: false,
      label: "Introduction",
      items: [
        "as-code/amql/index",
        "as-code/amql/design-principles",
      ],
    },
    {
      type: "category",
      label: "AML (Modeling Language)",
      collapsed: false,
      link: { type: "doc", id: "as-code/aml-quick-reference" },
      items: [
        {
          type: "category",
          label: "Types of Data Model",
          link: { type: "doc", id: "as-code/aml/model" },
          items: [
            // 'docs/as-code/aml/model',
            "as-code/aml/table-model",
            {
              type: "category", 
              label: "Query Model", 
              link: {type: "doc", id: "as-code/aml/query-model"},
              items: [
                "as-code/query-parameters",
                "as-code/persistence",
              ]
            },
          ],
        },
        "as-code/aml/field",
        "as-code/aml/dataset",
        "as-code/aml/relationship",
        "as-code/aml/module",
        {
          type: "category",
          label: "AML Data Format",
          link: { type: "doc", id: "as-code/data-format" },
          items: ["as-code/date-format", "as-code/number-format"],
        },
        {
          type: "category",
          label: "AML Reusability",
          items: [
            "as-code/aml/extend"
          ]
        }
      ],
    },
    {
      type: "category",
      collapsed: false,
      label: "AQL (Querying Language)",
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
                "as-code/amql/single-vs-multiple-aggregation-metrics",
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
                  label: "Time-based Functions",
                  items: [
                    "as-code/reference/running-total",
                    "as-code/reference/running_total_all",
                    "as-code/reference/period-to-date",
                    "as-code/reference/exact-period",
                    "as-code/reference/relative-period",
                    "as-code/reference/trailing_period",
                  ],
                },
                {
                  type: "category",
                  label: "Window Functions",
                  items: [
                    "as-code/reference/rank",
                    "as-code/reference/dense_rank",
                    "as-code/reference/previous",
                    "as-code/reference/next",
                    "as-code/reference/window_sum",
                    "as-code/reference/window_avg",
                    "as-code/reference/window_min",
                    "as-code/reference/window_max",
                    "as-code/reference/window_count",
                    "as-code/reference/window_stdev",
                    "as-code/reference/window_stdevp",
                    "as-code/reference/window_var",
                    "as-code/reference/window_varp",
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

  ],
  guides: [
    "guides/intro",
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
            "tutorials/using-pre-aggregations",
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
        'guides/performance/troubleshooting',
        'guides/performance/faqs',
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
