module.exports = {
  docs: [
    {
      type: 'category',
      label: 'Holistics',
      items: [
        'docs/intro',
      ]
    },
    {
      type: 'category',
      label: 'Getting Started',
      collapsed: false,
      items: [
        'docs/connect-database',
        {
          type: 'category',
          label: 'Databases',
          items: [
            'docs/data-warehouses',
            'docs/amazon-aws-athena-setup',
            'docs/amazon-rds-setup',
            'docs/bigquery-setup',
          ]
        },
        {
          type: 'category',
          label: 'Connection Settings',
          items: [
            'docs/data-connections',
            'docs/data-source-management',
            'docs/whitelist-holistics-ip-addresses',
            'docs/allow-external-connections',
            'docs/tunnel-setup',
            'docs/create-holistics-db-user',
            'docs/connection-timeout-setting',
          ]
        },
        {
          type: 'category',
          label: 'Integrations',
          items: [
            'docs/integrations',
            'docs/google-analytics-setup',
            'docs/csv-setup',
            'docs/google-spreadsheets-setup',
            'docs/pipedrive-setup',
            'docs/mongodb-setup',
            'docs/facebook-ads-setup',
          ]
        },
      ]
    },
    {
      type: 'category',
      label: 'Data Modeling',
      items: [
        'docs/data-modeling',
        {
          type: 'category',
          label: 'Data Model',
          items: [
            'docs/data-model',
            'docs/base-models',
            'docs/transform-models',
            'docs/import-models',
          ]
        },
        {
          type: 'category',
          label: 'Concepts',
          items: [
            'docs/model-fields',
            'docs/relationships',
            'docs/data-types',
            'docs/storage-settings',
          ]
        },
        'docs/import-data',
        'docs/transform-data',
        'docs/data-modeling-syntax'
      ]
    },
    {
      type: 'category',
      label: 'Data Reporting',
      items: [
        'docs/reporting',
        'docs/dashboards',
        'docs/datasets',
        'docs/explore-data',
        'docs/widgets',
        {
          type: 'category',
          label: 'Filters',
          items: [
            'docs/filters',
            'docs/filter-suggestions',
            'docs/filters/field-filters',
            'docs/filters/text-filters',
            'docs/filters/number-filters',
            'docs/filters/date-filters',
            'docs/filters/truefalse-filters',
          ]
        },
        {
          type: 'category',
          label: 'Data Drills',
          items: [
            'docs/date-drill',
            'docs/drill-through',
          ]
        },
        'docs/visualizations',
        'docs/data-format',
        {
          type: 'category',
          label: 'Chart Types',
          items: [
            'docs/charts/area-chart',
            'docs/charts/bar-chart',
            'docs/charts/bubble-chart',
            'docs/charts/cohort-retention',
            'docs/charts/column-chart',
            'docs/charts/combination-chart',
            'docs/charts/conversion-funnel',
            'docs/charts/gauge-chart',
            'docs/charts/map',
            'docs/charts/table',
            'docs/charts/line-chart',
            'docs/charts/metric-kpi',
            'docs/charts/metric-sheets',
            'docs/charts/pivot-table',
            'docs/charts/pie-chart-donut-chart',
            'docs/charts/scatter-chart',
            'docs/charts/radar-chart',
            'docs/charts/word-cloud',
          ]
        },
        'docs/working-with-dates',
        // 'docs/annotations',
        // 'docs/commenting-on-reports-and-dashboards',
        'docs/private-workspace',
      ]
    },
    {
      type: 'category',
      label: 'Embedded Analytics',
      items: [
        'docs/embedded-analytics',
        'docs/concurrent-workers',
        'docs/how-to-embed-your-holistics-dashboard',
      ]
    },
    {
      type: 'category',
      label: 'Data Delivery',
      items: [
        'docs/export-data',
        'docs/shareable-links',
        'docs/email-schedules',
        'docs/slack-schedules',
        'docs/export-google-sheet',
      ]
    },
    {
      type: 'category',
      label: 'User Management',
      items: [
        'docs/manage-users',
        'docs/permission-system',
        'docs/row-level-permission',
        'docs/user-attributes',
      ]
    },
    {
      type: 'category',
      label: 'Tools',
      items: [
        'docs/query-editor',
        'docs/themes-and-colors',
        'docs/get-data-via-api',
        'docs/holistics-cli',
        'docs/settings',
        'docs/job-queue-management',
        'docs/whitelist-ip-addresses',
        'docs/enterprise-features',
        'docs/data-caching',
      ]
    },
  ],
  guides: [
    'guides/intro',
    'guides/setup-bigquery',
    {
      type: 'category',
      label: 'Spinning up Data Warehouse',
      collapsed: false,
      items: [
        'guides/create-cloud-db',

      ]
    },
  ],
  faqs: [
    'faqs/intro',
    'faqs/create-reports-from-sql',
    'faqs/fan-out-issue'
  ]
};
