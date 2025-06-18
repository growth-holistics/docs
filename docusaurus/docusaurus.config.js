const path = require('path');
const webpack = require('webpack');
const math = require('remark-math');
const katex = require('rehype-katex');

const PrismLight = require('./src/utils/prismLight');
const PrismDark = require('./src/utils/prismDark');

module.exports = {
  title: 'Holistics Docs (4.0)',
  tagline: 'Documentation for Holistics - Self-service BI Platform',
  url: 'https://docs.holistics.io',
  baseUrl: '/',
  onBrokenLinks: 'throw',
  favicon: 'img/favicon.ico', //Tab Logo
  organizationName: 'holistics', // Usually your GitHub org/user name.
  projectName: 'docs', // Usually your repo name.
  scripts: [
    {
      src: '/js/tracking.js',
      async: false,
    },
  ],
  stylesheets: [
    "https://fonts.googleapis.com/icon?family=Material+Icons",
  ],
  themeConfig: {
    // image: 'https://cdn.holistics.io/landing/home/og-img-23.png',
    hubspot: {
      accountId: 7231626,
    },
    tableOfContents: {
      minHeadingLevel: 2,
      maxHeadingLevel: 6,
    },
    prism: {
      magicComments: [
        {
          className: 'theme-code-block-highlighted-line',
          line: 'highlight-next-line',
          block: {start: 'highlight-start', end: 'highlight-end'},
        },
        {
          className: 'theme-code-block-highlighted-line-gray',
          block: {start: 'highlight-gray-start', end: 'highlight-gray-end'},
        },
        {
          className: 'code-block-error-line',
          line: 'This will error',
        },
      ],
      additionalLanguages: ['ruby'],
      theme: PrismLight,
      darkTheme: PrismDark,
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
      title: 'Holistics',
      logo: {
        alt: 'Holistics',
        href: 'https://holistics.io',
        src: 'img/logo.png',
      },
      items: [
        {
          to: '/docs/',
          activeBaseRegex: 'docs(?!/charts|/visualizations)',
          label: 'Docs',
          position: 'left',
        },
        {
          to: '/as-code/amql/',
          label: 'AMQL',
          // activeBasePath: 'as-code',
          activeBaseRegex: 'as-code/[^guides]',
          position: 'left',
        },
        {
          to: '/docs/visualizations/',
          activeBaseRegex: 'docs/(charts|visualizations)',
          label: 'Visualizations',
          position: 'left',
        },
        // {
        //   to: '/guides/',
        //   label: 'Guides',
        //   // activeBasePath: 'guides',
        //   activeBaseRegex: '^/(guides|best-practices|tutorials|faqs)',
        //   position: 'left',
        // },
        {
          to: '/api/',
          label: 'API',
          activeBasePath: 'api',
          position: 'left',
        },
        { 
          to: '/release-notes',
          label: 'Release Notes',
          position: 'left' 
        },
        {
          href: 'https://roadmap.holistics.io/',
          label: 'Roadmap',
          position: 'left',
          className: 'navbar-item-no-icon',
        },
        {
          href: 'https://docs-v3.holistics.io',
          label: 'v3.0 Docs',
          position: 'right',
        },
        {
          href: 'https://community.holistics.io',
          label: 'Forum',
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
      copyright: `Copyright © ${new Date().getFullYear()} Holistics Software.`,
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
          customCss: [
            require.resolve('./src/css/custom.css'),
            require.resolve('./src/css/sidebar.css'),
            require.resolve('./src/css/docimage.css'),
          ],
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
            route: "/api",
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
    process.env.NODE_ENV === 'development' && require.resolve('./plugins/dev-redirects'),
    path.resolve(__dirname, 'plugins', 'docusaurus-video-player'),
    [
      require.resolve('./plugins/changelog/index.js'),
      {
        blogTitle: 'Release Notes',
        blogDescription: 'Release Notes of Holistics.io',
        blogSidebarCount: 'ALL',
        blogSidebarTitle: 'Release Notes',
        routeBasePath: 'release-notes',
        showReadingTime: false,
        postsPerPage: 10,
        archiveBasePath: null,
        feedOptions: {
          type: 'all',
          title: 'Release Notes',
          description: 'Release Notes of Holistics.io',
          copyright: `Copyright © ${new Date().getFullYear()} Holistics Software. All rights reserved.`,
          language: 'en',
        },
      },
    ],
    'docusaurus-plugin-hubspot',
    [
      path.resolve(__dirname, 'plugins', 'docusaurus-gtm-plugin'),
      {
        id: 'GTM-P8VLLZP',
      }
    ],
    path.resolve(__dirname, 'plugins', 'docusaurus-image-zoom'),
    async function scrollSidebarIntoView(context, options) {
      return {
        name: 'scroll-sidebar-into-view',
        getClientModules () {
          return [
            require.resolve('./plugins/scrollToActiveItem.ts'),
          ];
        }
      };
    },
  ].filter(Boolean),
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
