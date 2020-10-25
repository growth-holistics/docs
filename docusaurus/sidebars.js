module.exports = {
  docs: [
    {
      type: 'category',
      label: 'Getting Started',
      items: [
        'introduction',
        {
          type: 'category',
          label: 'Connect Database',
          items: [
            'data-connections',
            'data-source-management',
            'whitelist-holistics-ip-addresses',
            'allow-external-connections',
            'tunnel-setup',
            'create-holistics-db-user',
            'connection-timeout-setting',
          ]
        },
        {
          type: 'category',
          label: 'Supported Databases',
          items: [
            'data-warehouses',
            'amazon-aws-athena-setup',
            'amazon-rds-setup',
            'bigquery-setup',
          ]
        },
      ]
    },
    {
      type: 'category',
      label: 'Data Modeling',
      items: []
    },
    {
      type: 'category',
      label: 'Reporting',
      items: []
    },
    {
      type: 'category',
      label: 'Getting Started',
      items: []
    },
  ],
  guides: [
    'guides/index',
    'guides/create-dashboard',
  ]

};
