module.exports = {
  docs: [
    {
      type: 'category',
      label: 'The Basics',
      items: [
        'docs/intro',
        'docs/difference',
        'docs/how-holistics-works',
        'docs/how-holistics-fits-data-stack',
        'docs/key-concepts',
        // 'docs/data-security',
        // 'docs/data-processing-agreement'
        // 'docs/philosophy',
      ],
    },
    {
      type: 'category',
      label: 'Connecting Database',
      items: [
        'docs/connect/connect',
        {
          type: 'category',
          label: 'Direct Connection',
          items: [
            'docs/connect/connect-direct',
            'docs/connect/ip-whitelisting',
            'docs/connect/allow-remote-connections',
          ],
        },
        'docs/connect/connect-tunnel',
        'docs/connect/databases-supported',
        'docs/connect/dont-have-sql-database',
        'docs/connect/create-db-user',
        {
          type: 'category',
          label: 'Guides by DBs',
          items: [
            'docs/connect/databases/amazon-athena',
            'docs/connect/databases/bigquery',
            'docs/connect/databases/snowflake',
            'docs/connect/databases/azure-mssql',
            'docs/connect/databases/sql-server',
          ],
        },
        {
          type: 'category',
          label: 'Advanced Settings',
          items: [
            'docs/connect/query-timeout',
          ],
        },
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
      type: 'category',
      label: 'Building Data Models',
      items: [
        'docs/modeling/intro',
        'docs/data-model',
        {
          type: 'category',
          label: 'Types of Data Models ',
          items: [
            'docs/table-models',
            'docs/import-models',
            'docs/transform-models',
          ]
        },
        // 'docs/model-dependency',
        'docs/model-fields',
        'docs/relationships',
        'docs/storage-settings',
        'docs/add-metadata',
        //'docs/persist-model',
      ],
    },
    {
      type: 'category',
      label: 'Exploring Data',
      items: [
        'docs/how-data-exploration-works',
        'docs/datasets',
        'docs/relationships-in-dataset',
        {
          type: 'category',
          label: 'Dataset Exploration',
          items: [
            'docs/data-exploration-actions',
            'docs/fields-calculation',
            'docs/create-quick-exploration',
            'docs/aggregate-data',
            'docs/visualizing-formatting',
            'docs/filter-data',
            'docs/save-data-exploration'
          ]
        },
        'docs/business-calculation',
        // 'docs/explore-data',
        'docs/query-editor',
        // 'docs/widgets',
      ],
    },
    {
      type: 'category',
      label: 'Working with Dashboard',
      items: [
        // 'docs/reporting',
        // 'docs/dashboards',
        'docs/dashboard-intro',
        {
          type: 'category',
          label: 'Dashboard Widgets',
          items: [
            'docs/widget-types',
            'docs/add-widget',
            'docs/other-widget-operations'
          ]
        },
        {
          type: 'category',
          label: 'Dashboard Filters',
          link: { type: 'doc', id: 'docs/filters/index'},
          items: [
            'docs/filters/filter-types',
            'docs/filters/field-filters',
            {
              type: 'category',
              label: 'Manual Filters',
              items: [
                'docs/filters/text-filters',
                'docs/filters/number-filters',
                'docs/filters/truefalse-filters',
                'docs/filters/date-filters',
              ]
            },
            'docs/top-bottom-n-filter',
            'docs/filters/parent-child',
          ]
        },
        'docs/interact-with-dashboard',
        'docs/cross-filtering',
        'docs/drill-through',
        'docs/date-drill',
        'docs/dashboard-faqs'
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
      ]
    },
    {
      type: 'category',
      label: 'Sharing Data Externally',
      items: [
        'docs/delivery/export-data',
        'docs/delivery/shareable-links',
        'docs/delivery/email-schedules',
        'docs/delivery/sftp-schedules',
        'docs/delivery/slack-schedules',
        'docs/delivery/google-sheets',
        'docs/delivery/azure-blob-schedules',
        'docs/delivery/data-alert',
      ],
    },
    {
      type: 'category',
      label: 'Advanced Modeling',
      items: [
        // 'docs/model-fields',

        {
          type: 'category',
          label: 'Holistics Expression',
          items: [
            'docs/expression/intro',
            'docs/expression/aggregator-functions',
            'docs/expression/logical-functions',
            'docs/expression/functions-that-handle-null-or-zero-value',
            // 'docs/expression/filter-functions',
            'docs/expression/time-intelligence-functions',
        // 'docs/holistics-expression-reference',
            // {
            //   type: 'category',
            //   label: 'Reference',
            //   items: [
            //   ]
            // },
          ],
        },
        'docs/modeling/query-syntax',
        'docs/modeling/non-additive-measures',
        'docs/data-types',
        'docs/how-holistics-handles-joins'
      ],
    },
    {
      type: 'category',
      label: 'Visualizations & Formatting',
      items: [
        'docs/visualizations',
        {
          type: 'category',
          label: 'Basic Charts',
          items: [
            'docs/charts/table',
            'docs/charts/pivot-table',
            'docs/charts/line-chart',
            'docs/charts/area-chart',
            'docs/charts/bar-chart',
            'docs/charts/column-chart',
            'docs/charts/pie-chart-donut-chart',
            'docs/charts/scatter-chart',
            'docs/charts/bubble-chart',
            'docs/charts/combination-chart'
          ],
        },
        {
          type: 'category',
          label: 'Advanced Charts',
          items: [
            'docs/charts/cohort-retention',
            'docs/charts/conversion-funnel',
            'docs/charts/gauge-chart',
            'docs/charts/map',
            'docs/charts/metric-kpi',
            'docs/charts/metric-sheets',
            'docs/charts/radar-chart',
            'docs/charts/word-cloud',
            'docs/reporting/period-over-period',
            'docs/running-total'
          ],
        },
        {
          label: 'Working with Geo Maps',
          type: 'category',
          items: [
            'guides/map/create-filled-map',
            'guides/map/create-point-map',
            'guides/map/create-custom-map',
            'guides/map/create-heatmap',
            'guides/map/improve-map-precision',
          ],
        },
        {
          label: 'Formatting your Data',
          type: 'category',
          items: [
            'docs/data-format',
            'docs/supported-location-formats',
          
          ],
        },
        'docs/data-sort',
        'docs/themes-and-colors',
      ],
    },
    {
      type: 'category',
      label: 'Working with Dates',
      items: [
        'docs/datetimes/timezones',
        'docs/datetimes/relative-dates',
        'docs/datetimes/week-start-day',
      ],
    },
    {
      type: 'category',
      label: 'Data Access Control',
      items: [
        'docs/permission-system',
        'docs/user-types',
        'docs/user-attributes',
        'docs/workspaces',
        'docs/access-control/row-level-permission',
        'docs/access-control/column-level-permission',
        'docs/access-control/date-based-access-control',
        'docs/restrict-access-by-ip',
      ],
    },
    {
      type: 'category',
      label: 'Embedded Analytics',
      items: [
        'docs/embedded-analytics/index',
        'docs/embedded-analytics/permission-settings',
        'docs/embedded-analytics/filter-display-settings',
        'docs/embedded-analytics/other-configurations',
        'docs/embedded-analytics/drill-through-embed',
        'docs/embedded-analytics/integrate-into-application',
        'docs/embedded-analytics/security',
        'docs/embedded-analytics/faqs',
        'docs/how-to-embed-your-holistics-dashboard',
      ],
    },
    {
      type: 'category',
      label: '2.0 to 3.0 Migration',
      items: [
        'docs/migrate-to-v3/check-product-version',
        'docs/migrate-to-v3/intro',
        'faqs/holistics-2.7',
        'docs/product-versions',
      ],
    },
    {
      type: 'category',
      label: 'As-Code (Holistics 4.0)',
      items: [
        'docs/as-code/intro',
        'docs/3.0-vs-4.0',
        'docs/as-code/get-started',
        {
          type: 'category',
          label: 'Development Concept',
          items: [
            'docs/as-code/development/project',
            'docs/as-code/development/dev-prod-mode',
          ],
        },
        {
          type: 'category',
          label: 'AML Syntax Reference',
          items: [
            'docs/as-code/aml-quick-reference',
            {
              type: 'category',
              label: 'Data Model Reference',
              items: [
                'docs/as-code/aml/model',
                'docs/as-code/aml/table-model',
                'docs/as-code/aml/query-model',
              ]
            },
            'docs/as-code/aml/field',
            'docs/as-code/aml/dataset',
            'docs/as-code/aml/relationship',
            'docs/as-code/persistence',
          ],
        },
        'docs/git-version-control',
        'docs/as-code/external-git',
        'docs/as-code/reporting-validation',
        'docs/dbt-integration',
      ],
    },

    {
      type: 'category',
      label: 'Internal Mechanism',
      items: [
        'docs/data-centers',
        'docs/data-caching',
        'docs/concurrent-workers',
        'docs/job-queue-management',
      ],
    },
    {
      type: 'category',
      label: 'Billing & Subscriptions',
      items: [
        'docs/billing-and-subscriptions/subscribe-to-a-plan',
        'docs/billing-and-subscriptions/cancel-a-subscription',
        'docs/billing-and-subscriptions/billing',
      ]
    },
    {
      type: 'category',
      label: 'Adminstration',
      items: [
        // 'docs/data-centers',
        // 'docs/data-caching',
        // 'docs/concurrent-workers',
        // 'docs/job-queue-management',
        'docs/enterprise-features',
        'docs/settings',
        'docs/user-management',
        {
          type: 'category',
          label: 'Authentication',
          items: [
            'docs/user-authentication',
            'docs/sso-config',
          ]
        },
        'docs/monitoring-dashboard',
        'docs/impersonation-mode',
        'docs/data-source-management',
      ],
    },
    {
      type: 'category',
      label: 'Customer Support',
      items: [
        'docs/support-sla',
        'docs/support-tips',
        'docs/support-impersonation',
      ],
    },
    {
      type: 'category',
      label: 'Security & Compliance',
      items: [
        'docs/data-security',
        'docs/gdpr',
        'docs/data-processing-agreement',
        'docs/privacy-policy',
        'docs/terms-of-service',
        'docs/responsible-disclosure'
      ],
    },
  ],
  guides: [
    {
      label: 'Introduction',
      type: 'category',
      items: [
        'guides/intro',
        // 'guides/intro',
        // 'docs/for-data-teams',
        // 'docs/for-business-teams',
      ],
    },
    {
      type: 'category',
      label: 'Walkthrough Tutorial',
      items: [
        'tutorials/getting-started',
        'tutorials/access-demo-account',
        {
          type: 'category',
          label: 'Develop a Dataset',
          items: [
            'tutorials/create-table-models',
            'tutorials/add-custom-fields',
            'tutorials/create-explore-dataset',
            'tutorials/add-relationships',
          ],
        },
        {
          type: 'category',
          label: 'Develop a Dashboard',
          items: [
            'tutorials/create-a-dashboard',
            'tutorials/add-widgets',
            'tutorials/add-filters',
            'tutorials/interact-dashboard',
            'tutorials/use-drill-through',
            'tutorials/schedule-dashboard',
            'tutorials/transform-data',
          ],
        },
      ],
    },

    {
      label: 'Reporting',
      type: 'category',
      collapsed: false,
      items: [
        'guides/how-to-rename-field',
        'guides/filter-by-measure',
        'guides/build-period-over-period-metrics',
        'guides/join-tables',
        'guides/cohort-retention-report',
        'guides/running-total-report',
        'guides/setting-goal-metric-in-holistics',
        'guides/calculate-percent-of-total',
        'guides/point-in-time-report',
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
      type: 'category',
      label: 'Combining Data',
      items: [
        // 'guides/connect-to-data-warehouse',
        // 'guides/third-party-models',
        'guides/consolidate-data-from-different-sources',
        'guides/import-data-from-google-sheet',
      ],
    },
    {
      label: 'Working with NoSQL data',
      type: 'category',
      items: [
        'guides/mongodb-reporting',
        'guides/handle-nested-json',
        // 'guides/how-to-work-with-pipedrives-custom-fields',
      ],
    },
    {
      label: 'Modeling Best Practices',
      type: 'category',
      items: [
        'guides/using-date-dim-model',
        // 'guides/get-data-via-api',
      ],
    },
    {
      type: 'category',
      label: 'Spinning up DBs',
      items: [
        'guides/setup-db/bigquery',
        'guides/setup-db/google-cloud-sql',
      ],
    },
    'guides/optimize-holistics-reporting-performance',
    'guides/using-user-attributes-in-aml',
  ],
  faqs: [
    'faqs/intro',
    // 'faqs/billing-and-subscriptions',
    'faqs/create-reports-from-sql',
    'faqs/fan-out-issue',
    'faqs/troubleshoot-modeling',
    'faqs/troubleshoot-reporting',
    'faqs/view-options',
    {
      label: 'BigQuery',
      type: 'category',
      items: [
        'faqs/bigquery-too-many-subqueries-query-too-complex',
        'faqs/bigquery-date-sharded-table',
      ],
    },
    {
      label: 'Snowflake',
      type: 'category',
      items: [
        'faqs/snowflake-query-multiple-databases',
      ],
    },
    {
      label: 'PostgreSQL',
      type: 'category',
      items: ['faqs/postgresql-cancelling-statement-conflict-recovery'],
    },
    {
      label: 'Redshift',
      type: 'category',
      items: ['faqs/redshift-avg-function-rounds-results'],
    },
  ],
  api: [
    'api/index',
    // {
    //   type: 'category',
    //   collapsed: false,
    //   label: 'API v1',
    //   items: [
    //     'api/jobs',
    //   ]
    // },
    'docs/holistics-cli',
    {
      type: 'category',
      label: 'API V1 Docs',
      items: [
        'api/v1/user-api',
        'api/v1/group-api'
      ]
    },
    {
      type: 'link',
      label: 'API V2 Docs',
      href: '/api/v2',
    },
    {
      type: 'category',
      collapsed: false,
      label: 'Tutorials',
      items: [
        'api/v2/get-data',
        'api/v2/create-data-schedule',
    ],
    },
  ],
};
