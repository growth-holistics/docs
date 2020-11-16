const path = require('path');

module.exports = {
  title: 'Holistics Docs',
  tagline: 'Documentation for Holistics - Self-service BI Platform',
  url: 'https://docs.holistics.io',
  baseUrl: '/',
  onBrokenLinks: 'throw',
  favicon: 'img/favicon.ico',
  organizationName: 'holistics', // Usually your GitHub org/user name.
  projectName: 'docs', // Usually your repo name.
  scripts: [
    'https://fonts.googleapis.com/css?family=Inter&display=swap',
  ],
  themeConfig: {
    navbar: {
      title: 'Holistics Docs',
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
          to: 'https://releases.holistics.io',
          label: 'Release Notes',
          position: 'left',
        },
        {
          href: 'https://docs-v2.holistics.io',
          label: 'Holistics 2.0 Docs',
          position: 'right',
        },
        {
          href: 'https://holistics.io',
          label: 'Holistics.io',
          position: 'right',
        },
      ],
    },
    googleAnalytics: {
      trackingID: 'UA-47899822-3',
    },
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
          // editUrl:
          //   'https://github.com/holistics/docs/edit/master/website/',
        },
        theme: {
          customCss: require.resolve('./src/css/custom.css'),
        },
        googleAnalytics: {
          trackingID: 'UA-47899822-3',
        },
      },
    ],
  ],
  plugins: [
    [
      require.resolve("@easyops-cn/docusaurus-search-local"),
      {
        // `hashed` is recommended as long-term-cache of index file is possible.
        hashed: true,
        indexBlog: false,
      },
    ],
    [
      path.resolve(__dirname, 'plugins', 'docusaurus-gtm-plugin'),
      {
        id: 'GTM-P8VLLZP',
      }
    ]
  ],
};
