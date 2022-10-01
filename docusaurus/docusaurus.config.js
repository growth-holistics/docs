const path = require('path');
const webpack = require('webpack');
const math = require('remark-math');
const katex = require('rehype-katex');

module.exports = {
  title: 'Holistics Docs',
  tagline: 'Documentation for Holistics - Self-service BI Platform',
  url: 'https://docs.holistics.io',
  baseUrl: '/',
  onBrokenLinks: 'throw',
  favicon: 'img/favicon.ico',
  organizationName: 'holistics', // Usually your GitHub org/user name.
  projectName: 'docs', // Usually your repo name.
  stylesheets: [
    "https://fonts.googleapis.com/icon?family=Material+Icons",
  ],
  themeConfig: {
    tableOfContents: {
      minHeadingLevel: 2,
      maxHeadingLevel: 6,
    },
    metadata: [{name: 'Holistics Docs', title: 'Holistics Docs Page'}],
    prism: {
      additionalLanguages: ['ruby'],
    },
    algolia: {
      // appId:  'BH4D9OD16A',
      appId:  'PP5H9OTYSP',
      apiKey: '4eb1529cca2ee74cfd5533fa0a7026f0',
      indexName: 'holistics',
      // contextualSearch: true
      startUrls: ['https://docs.holistics.io/docs'],
      searchParameters: {},
    },
    navbar: {
      title: 'Holistics Docs (3.0)',
      logo: {
        alt: 'Holistics',
        src: 'img/logo.png',
      },
      items: [
        {
          to: '/docs/',
          activeBasePath: 'docs',
          label: 'Docs',
          position: 'left',
        },
        {
          to: '/guides/',
          label: 'Guides',
          activeBasePath: 'guides',
          position: 'left',
        },
        {
          to: '/faqs/',
          label: 'FAQs',
          activeBasePath: 'faqs',
          position: 'left',
        },
        {
          to: '/api/',
          label: 'API',
          activeBasePath: 'api',
          position: 'left',
        },
        {
          href: 'https://releases.holistics.io',
          label: 'Release Notes',
          position: 'left',
        },
        {
          href: 'https://community.holistics.io',
          label: 'Community',
          position: 'left',
        },
        {
          href: 'https://docs-v2.holistics.io',
          label: '(To 2.0 Docs)',
          position: 'right',
        },
        {
          href: 'https://holistics.io',
          label: 'Homepage',
          position: 'right',
        },
      ],
    },

    // googleAnalytics: {
    //   trackingID: 'UA-47899822-3',
    // },
    footer: {
      style: 'dark',
      links: [
        // {
        //   title: 'Holistics Docs',
        //   items: [
        //     {
        //       label: 'Holistics.io',
        //       to: 'https://www.holistics.io',
        //     },
        //   ],
        // },
        // {
        //   title: 'Community',
        //   items: [
        //     {
        //       label: 'Stack Overflow',
        //       href: 'https://stackoverflow.com/questions/tagged/docusaurus',
        //     },
        //     {
        //       label: 'Discord',
        //       href: 'https://discordapp.com/invite/docusaurus',
        //     },
        //     {
        //       label: 'Twitter',
        //       href: 'https://twitter.com/docusaurus',
        //     },
        //   ],
        // },
        // {
        //   title: 'More',
        //   items: [
        //     {
        //       label: 'GitHub',
        //       href: 'https://github.com/facebook/docusaurus',
        //     },
        //   ],
        // },
      ],
      copyright: `Copyright © ${new Date().getFullYear()} Holistics Data.`,
    },
  },
  presets: [
    [
      '@docusaurus/preset-classic',
      {
        docs: {
          sidebarPath: require.resolve('./sidebars.js'),
          routeBasePath: '/',
          remarkPlugins: [math],
          rehypePlugins: [katex],
          // editUrl:
          //   'https://github.com/holistics/docs/edit/master/website/',
        },
        theme: {
          customCss: require.resolve('./src/css/custom.css'),
        },
        // googleAnalytics: {
        //   trackingID: 'UA-47899822-3',
        // },
      },
    ],
    [
      "redocusaurus",
      {
        specs: [
          {
            route: "/api/v2",
            spec: require.resolve('./static/api/v2.yml'),
          },
        ],
        theme: {
          redocOptions: {
            hideDownloadButton: false,
          },
        },
      },
    ],
  ],
  plugins: [
    [
      path.resolve(__dirname, 'plugins', 'docusaurus-gtm-plugin'),
      {
        id: 'GTM-P8VLLZP',
      }
    ],
    [
      path.resolve(__dirname, 'plugins', 'docusaurus-image-zoom'),
      {
        selector: '.markdown img'
      }
    ],
    // [
    //   path.resolve(__dirname, 'plugins', 'docusaurus-get-feedback'),
    //   {}
    // ],
    require.resolve('./docusaurusWebpack5Config'),
  ],
  stylesheets: [
    {
      href: 'https://cdn.jsdelivr.net/npm/katex@0.13.24/dist/katex.min.css',
      type: 'text/css',
      integrity:
        'sha384-odtC+0UGzzFL/6PNoE8rX/SPcQDXBJ+uRepguP4QkPCm2LBxH3FA3y+fKSiJ+AmM',
      crossorigin: 'anonymous',
    },
  ],
};
