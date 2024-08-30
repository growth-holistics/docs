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
        {type: "doc", id: "docs/product-versions/overview", label: "All Product Versions"},
        "docs/product-versions/check-version",
        "docs/product-versions/3.0-vs-4.0",
        "as-code/3.0-to-4.0-migration",
      ]
    },
    {type: "doc", id: "docs/key-concepts"},

    // ===== Analytics Development =====
    {type: "html", value: "<b>Analytics Development<b>", className: "title",},
    {
      type: "category",
      label: "Getting Started",
      items: [
        {type: "doc", id: "docs/modeling/intro"},
        {type: "doc", id: "docs/development/aml-studio",},
        {type: "doc", id: "docs/development/dev-workflow"}, 
        {type: "doc", id: "docs/development/project",},
      ]
    },
    
    {
      type: "category",
      label: "Connect Database",
      items: [
        {type: "doc", id: "docs/connect/connect"},
        {type: "doc", id: "docs/connect/databases-supported"},
        {
          type: "category",
          label: "DB-specific guides",
          items: [
            "docs/connect/databases/amazon-athena",
            "docs/connect/databases/azure-mssql",
            "docs/connect/databases/bigquery",
            "docs/connect/databases/databricks",
            "docs/connect/databases/snowflake",
            "docs/connect/databases/sql-server",
          ],
        },
        {type: "doc", id: "docs/data-source-management"},
        {
          type: "category",
          label: "Direct Connection",
          link: { type: "doc", id: "docs/connect/connect-direct" },
          items: [
            "docs/connect/ip-whitelisting",
            "docs/connect/allow-remote-connections",
          ],
        },
        {type: "doc", id: "docs/connect/connect-tunnel"},
        {type: "doc", id: "docs/connect/create-db-user"},
        {type: "doc", id: "docs/connect/query-timeout"},
        {type: "doc", id: "docs/connect/dont-have-sql-database"},
      ],
    },
    {
      type: "category",
      label: "Build Data Models",
      items: [
        "docs/data-model",
        "docs/table-models",
        {
          type: "category", 
          label: "Query Models",
          link: {type: "doc", id: "docs/query-models"},
          items: [
            "docs/modeling/persistence",
            "docs/modeling/query-parameters",
          ]
        },
        "docs/relationships",
        "docs/model-fields",
        "docs/data-types",
      ],
    },
    {
      type: "category",
      label: "Build Datasets",
      items: [
        {type: "doc", id: "docs/dsets/datasets", label: "Datasets Basics"},
        {type: "doc", id: "docs/dsets/relationships-in-dataset"},
        {type: "doc", id: "docs/dsets/dataset-path-ambiguity", label: "Handle Path Ambiguity"},
        {type: "doc", id: "docs/dsets/dataset-view"},
        {type: "doc", id: "docs/dsets/aggregate-awareness"},
        {type: "doc", id: "docs/dsets/best-practices"},
      ],
    },
    {
      type: "category",
      label: "Build Metrics",
      items: [
        "docs/modeling/what-is-a-metric",
        "docs/modeling/metrics-in-datasets",
        "docs/modeling/non-additive-metrics",
      ]
    },
    // {
    //   type: "category",
    //   label: "Other Modeling Topics",
    //   items: [
    //     "docs/modeling/query-syntax",
    //     "guides/handle-nested-json",
    //   ],
    // },
    {type: "doc", id: "docs/development/reporting-validation", label: "Validate Reports"},
    {type: "doc", id: "docs/development/dev-prod-mode", label: "Code Deployment"},
    {
      type: "category",
      label: "dbt Integration",
      items: [
        "docs/dbt-integration/index",
        "docs/dbt-integration/core",
        "docs/dbt-integration/cloud",
      ],
    },
    {type: "doc", id: "docs/development/dynamic-data-source", label: "Dynamic Data Sources"},
    {
      type: "category",
      label: "FAQs",
      items: [
        "docs/faqs/how-holistics-handles-joins",
        "docs/faqs/fan-out-issue",
      ]
    },
    {
      type: "category",
      label: "Legacy Features",
      items: 
        [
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

    // ===== Reporting =====
    {type: "html", value: "<b>Reporting<b>", className: "title"},
    {
      type: "category",
      label: "Canvas Dashboard",
      items: [
        "docs/canvas-dashboard/intro",
        {
          type: "category",
          label: "Create & Edit Canvas Dashboard",
          items: [
            "docs/canvas-dashboard/create-edit-canvas-dashboard/canvas-dashboard-workspace",
            "docs/canvas-dashboard/create-edit-canvas-dashboard/development-workflows",
            "docs/canvas-dashboard/create-edit-canvas-dashboard/in-reporting",
            "docs/canvas-dashboard/create-edit-canvas-dashboard/in-modeling",
          ],
        },
        "docs/canvas-dashboard/interact-with-canvas-dashboard",
        "docs/canvas-dashboard/dashboard-themes",
        {
          type: "category",
          label: "Guides",
          items: [
            "docs/canvas-dashboard/reusable-components",
            "docs/canvas-dashboard/build-similar-dashboards",
            "docs/canvas-dashboard/build-resuable-dashboards-for-multiple-clients"
          ],
        },
      ]
    },
    {
      type: "category",
      label: "Build Dashboards",
      items: [
        "docs/dashboards/dashboards",
        "docs/drill-through",
        "docs/date-drills",
      ],
    },
    {
      type: "category",
      label: "Work with Filters",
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
        "docs/top-bottom-n-filter",
        "docs/filters/parent-child",
        "docs/cross-filtering",
        "docs/filters/show-row-no-data-applying-filter",
        "docs/filter-with-condition-group",
        "docs/url-parameters",
      ],
    },
    {type: "doc", label: "Explore Data", id: "docs/data-exploration"},
    {
      type: "category",
      label: "Work with Date and Time",
      items: [
        "docs/datetimes/timezones",
        "docs/datetimes/database-setup-for-timezones",
        "docs/datetimes/week-start-day",
      ],
    },
    {
      type: "category",
      label: "Other Reporting Topics",
      items: [
        {type: "doc", id: "docs/data-format"},
        {type: "doc", id: "docs/data-caching"},
        {type: "doc", id: "docs/actions"},
      ]
    },
    {
      type: "category",
      label: "Analytics Use Cases",
      items: [
        "docs/reporting/period-comparison",
        "docs/running-total",
        "docs/moving-calculation",
        "docs/percent-of-total",
        "docs/trend-line",
        "docs/reference-line",
      ],
    },

    // ===== Version Control & CI/CD =====
    {type: "html", value: "<b>Version Control & CI/CD<b>", className: "title",},
    {type: "doc", id: "docs/git-version-control/intro", label: "Version Control with Git"},
    {type: "doc", id: "docs/git-version-control/branch-management"},
    {type: "doc", id: "docs/git-version-control/version-restore"},
    {type: "doc", id: "docs/git-version-control/resolve-merge-conflicts"},
    {type: "doc", id: "docs/git-version-control/external-git"},
    {type: "doc", id: "docs/git-version-control/code-review"},
    {
      type: "category",
      label: "Continuous Integration & Deployment (CI/CD)",
      items: [
        "docs/continuous-integration/index",
        "docs/continuous-integration/dbt-holistics-validation",
        "docs/continuous-integration/dynamic-dev-prod-environment",
        "docs/continuous-integration/pr-workflow-auto-deploy",
      ],
    },
    // Git basic?

    // ===== Data Sharing =====
    {type: "html", value: "<b>Data Sharing<b>", className: "title"},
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
    {type: "doc", id: "docs/embedded-analytics/how-to-embed-your-holistics-dashboard",},
    {
      type: "category", 
      label: "Settings",
      items: [
        
        {type: "doc", id: "docs/embedded-analytics/other-configurations",},
        {type: "doc", id: "docs/embedded-analytics/controls-settings", label: "Controls Settings",},
        {type: "doc", id: "docs/embedded-analytics/permission-settings",},
      ]
    },
    {
      type: "category",
      label: "Other Features",
      items: [
        {type: "doc", id: "docs/embedded-analytics/drill-through-embed",},
        {type: "doc", id: "docs/embedded-analytics/ea-timezone-settings",},
      ]
    },
    {
      type: "category",
      label: "How it works",
      items: [
        {type: "doc", id: "docs/embedded-analytics/embed-workers",},
        {type: "doc", id: "docs/embedded-analytics/ea-authentication",},
      ]
    },
    {type: "doc", id: "docs/embedded-analytics/security", label: "Security",},
    {type: "doc", id: "docs/embedded-analytics/faqs",},

    // ===== Security & Legal Compliance =====
    {type: "html", value: "<b>Security & Legal Compliance<b>", className: "title"},
    {type: "doc", id: "docs/security-compliance/intro", label: "Introduction"},
    {type: "doc", id: "docs/security-compliance/data-security"},
    {type: "doc", id: "docs/security-compliance/gdpr"},
    {type: "doc", id: "docs/security-compliance/soc2"},
    {type: "doc", id: "docs/security-compliance/data-processing-agreement"},
    
    {
      type: "category", 
      label: "DPA Annexes", 
      items: [
        {type: "doc", id: "docs/security-compliance/annex-subject-matter", label: "Annex 1: Subject Matter"},
        {type: "doc", id: "docs/security-compliance/annex-security-measures", label: "Annex 2: Security Measures"},
        {type: "doc", id: "docs/security-compliance/annex-sub-processors", label: "Annex 3: Sub-processors"},
      ]
    },
    
    {type: "doc", id: "docs/security-compliance/privacy-policy"},
    {type: "doc", id: "docs/security-compliance/terms-of-service"},
    {type: "doc", id: "docs/security-compliance/responsible-disclosure"},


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
          id: 'docs/monitoring/job-monitoring',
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
            "docs/monitoring/monitoring-dashboard-intro",
            "docs/monitoring/activity-logs",
            "docs/monitoring/usage-monitoring",
            "docs/monitoring/job-monitoring",
            "docs/monitoring/performance-monitoring"
          ],
        },
        "docs/impersonation-mode",
        // "docs/data-source-management",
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
    {type: "doc", id: "docs/data-centers"},
  ],

  visualizations: [
    // ===== Visualization & Formatting =====
    {type: "doc", id: "docs/charts/index", label: "Introduction"},

    {type: "html", value: "<b>Basic Charts<b>", className: "title"},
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
      ]
    },
    {
      type: "category", 
      label: "Single Value, KPI and Metrics",
      collapsed: false, 
      items: [
        "docs/charts/metric-kpi",
        "docs/charts/gauge-chart",
      ]
    }, 
    {
      type: "category",
      label: "Line, Bar and other charts",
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
      ]
    },
    {
      type: "category",
      label: "Maps",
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
      collapsed: false,
      link: {type: "doc", id: "docs/charts/custom-charts/library/intro",},
      items: [
        {type: "doc", id: "docs/charts/custom-charts/library/intro", label: "Introduction"},
        "docs/charts/custom-charts/library/box-plot",
        "docs/charts/custom-charts/library/bubble-chart",
        "docs/charts/custom-charts/library/candlestick-chart",
        "docs/charts/custom-charts/library/error-bar",
        "docs/charts/custom-charts/library/histogram",
        "docs/charts/custom-charts/library/multi-value-gauge",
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
    
    {type: "html", value: "<b>Introduction<b>", className: "title"},
    "as-code/amql/index",
    "as-code/amql/design-principles",

    // ===== AML =====
    {type: "html", value: "<b>AML (Modeling Language)<b>", className: "title"},
  "as-code/aml/overview" ,
  "as-code/aml/examples" ,
    {
      type: "category",
      label: "AML Models",
      link: { type: "doc", id: "as-code/aml/model" },
      items: [
        "as-code/aml/table-model",
        "as-code/aml/query-model",
      ]
    },
    "as-code/aml/persistence",
    "as-code/aml/field",
    "as-code/aml/dataset",
    "as-code/aml/relationship",
    "as-code/aml/dashboard",
    "as-code/aml/module",
    {
      type: "category",
      label: "AML Data Format",
      link: { type: "doc", id: "as-code/data-format" },
      items: ["as-code/date-format", "as-code/number-format"],
    },
    "as-code/aml/types",
    {
      type: "category",
      label: "AML Reusability",
      link: { type: "doc", id: "as-code/aml/reusability-overview" },
      items: [
        "as-code/aml/constant",
        "as-code/aml/func",
        "as-code/aml/extend",
        "as-code/aml/string-interpolation",
      ]
    },


    {type: "html", value: "<b>AQL (Querying Language)<b>", className: "title"},
    'as-code/aql/overview',
    "as-code/aql/getting-started",
    "as-code/aql/learn-in-30-minutes",
    // Cheatsheet,
    "as-code/amql/aql-basic-modeling",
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

    {type: "html", value: "<b>AQL Metrics<b>", className: "title"},
    "as-code/amql/aql-metrics",
    "as-code/amql/metrics-by-example",
    "as-code/amql/aql-concepts-context",
    "as-code/amql/level-of-detail",
    "as-code/amql/single-vs-multiple-aggregation-metrics",

    { type: "html", value: "<b>AQL Components<b>", className: "title" },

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
    { type: "html", value: "<b>AQL Functions<b>", className: "title" },
    { type: "doc", id: "as-code/reference/function" },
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
    "as-code/reference/metric-function",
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
        'as-code/reference/keep',
        "as-code/reference/dimensionalize",
        // 'as-code/reference/eval',
      ],
    },
    {
      type: "category",
      label: "Time-based Functions",
      items: [
        "as-code/reference/running-total",
        // "as-code/reference/running_total_all", -> hide this because this function will be deprecated
        "as-code/reference/period-to-date",
        "as-code/reference/exact-period",
        "as-code/reference/relative-period",
        "as-code/reference/trailing_period",
      ],
    },
    "as-code/reference/window-function",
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

    "as-code/reference/aggregator-functions",
    "as-code/reference/logical-functions",
    "as-code/reference/math-functions",
    "as-code/reference/time-intelligence-functions",
    "as-code/reference/null-and-zero-functions",
    "as-code/reference/miscellaneous-functions",
  ],

  guides: [
    // ===== Guides - Intro =====
    {type: "html", value: "<b>Getting Started with Holistics<b>", className: "title"},

    "guides/intro",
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


    // ===== Best Practices =====
    {type: "html", value: "<b>Best Practices<b>", className: "title"},
    {
      type: "category",
      label: "Modeling best practices",
      link: { type: "doc", id: "best-practices/modeling/intro" },
      items: [
        "best-practices/modeling/organize-project",
        "best-practices/modeling/design-models",
        "best-practices/modeling/write-transform",
        "best-practices/modeling/meaning-name",
        // "best-practices/modeling/use-syntax",
      ],
    },
    
    {
      type: "category",
      label: "Dashboard best practices",
      link: { type: 'doc', id: 'best-practices/dashboard'},
      items: ["best-practices/dashboard"],
    },


    // ===== Reporting How-tos =====
    {type: "html", value: "<b>Reporting & Analytics Guides<b>", className: "title"},

    {
      type: "category",
      label: "Common Analytics Techniques",
      items: [
        // "as-code/guides/aql-cohort-analysis",
        "as-code/guides/aql-cohort-retention",
        "as-code/guides/aql-cross-model-calculation",
        "as-code/guides/aql-cumulative-metrics",
        "as-code/guides/aql-moving-average",
        "as-code/guides/aql-nested-aggregation",
        "as-code/guides/aql-percent-of-total",
        "as-code/guides/aql-period-comparison",
        "guides/point-in-time-report",
        "as-code/guides/aql-rank",
        "as-code/guides/aql-semi-additive-calculation",
        "guides/extract-subfields-from-datetime-value",
        "guides/filter-by-measure",
        "guides/using-date-dim-model",
        "guides/setting-goal-metric-in-holistics",
      ]
    },

    {
      type: "category",
      label: "Specific Reporting Use Cases",
      items: [
        "as-code/guides/aql-customer-order-frequency",    
        
      ]
    },
    {
      type: "category",
      label: "Analytics Reusability Use Cases",
      items: [
        "as-code/guides/const-reuse-sql-definitions",
        "as-code/guides/extend-role-playing-dimension",
        "as-code/guides/extend-metric-store",
        "as-code/guides/extend-reuse-modify-expose-data",
        "as-code/guides/extend-reuse-modify-values",
        "as-code/guides/extend-create-new-models-on-the-fly"
      ]
    },
    
    // Hide these until we figure out a better way to use them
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
    // {
    //   type: "category",
    //   label: "Combining Data",
    //   items: [
    //     // 'guides/connect-to-data-warehouse',
    //     // 'guides/third-party-models',
    //     "guides/consolidate-data-from-different-sources",
    //     "guides/import-data-from-google-sheet",
    //     // 'docs/google-analytics-setup'
    //   ],
    // },
    // {
    //   label: "Working with NoSQL data",
    //   type: "category",
    //   items: [
    //     "guides/mongodb-reporting",
    //     "guides/handle-nested-json",
    //     // 'guides/how-to-work-with-pipedrives-custom-fields',
    //   ],
    // },
    //{
    //label: 'Modeling Best Practices',
    //type: 'category',
    //items: [
    //'guides/using-date-dim-model',
    // 'guides/get-data-via-api',
    //],
    //},
    // {
    //   type: "category",
    //   label: "Spinning up DBs",
    //   items: ["guides/setup-db/bigquery", "guides/setup-db/google-cloud-sql"],
    // },
    
    
    // ===== Performance =====
    {type: "html", value: "<b>Performance<b>", className: "title"},
    {
      type: "category",
      label: "General Optimization",
      link: {type: "doc", id: "guides/performance/optimizations"},
      items: [
        'guides/performance/optimizations',
        'guides/performance/troubleshooting',
        'guides/performance/faqs',
        "as-code/aml/use-cases/build-multiple-pre-aggregates",
      ],
    },
    {
      type: "category",
      label: "Reports Optimization",
      link: {
        type: "doc",
        id: "guides/optimize-holistics-reporting-performance",
      },
      items: [
        "guides/optimize-holistics-reporting-performance",
        "docs/report-performance",
        "docs/investigate-and-troubleshoot-dw-issues",
      ],
    },
    {
      type: "category",
      label: "Support",
      items: [
        'guides/jobs/slow-jobs-support',
      ],
    },


    // ===== Management =====
    {type: "html", value: "<b>Management<b>", className: "title"},
    {
      type: "category",
      label: "Access Control",
      items: [
        {type: "doc", id: "guides/using-user-attributes-in-aml"},
      ]
    },


    // ===== Others =====
    {type: "html", value: "<b>Others<b>", className: "title"},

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

        // {
        //   label: "Airflow",
        //   type: "category",
        //   items: ["faqs/flow-based-scheduling-with-airflow"],
        // },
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
