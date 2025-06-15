import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';
import path from 'path';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';

// const {default: remarkMath} = require('remark-math');
// const {default: rehypeKatex} = require('rehype-katex');

// import PrismLight from './src/utils/prismLight';
// import PrismDark from './src/utils/prismDark';

const config: Config = {
  title: 'Holistics Docs (4.0)',
  tagline: 'Documentation for Holistics - Self-service BI Platform',
  url: 'https://docs.holistics.io',
  baseUrl: '/',
  favicon: 'img/favicon.ico', //Tab Logo
  organizationName: 'holistics', // Usually your GitHub org/user name.
  projectName: 'docs', // Usually your repo name.

  onBrokenLinks: 'throw',
  onBrokenMarkdownLinks: 'warn',

  scripts: [
    { src: '/js/tracking.js', async: false, },
  ],
  stylesheets: [
    "https://fonts.googleapis.com/icon?family=Material+Icons",
    {
      href: 'https://cdn.jsdelivr.net/npm/katex@0.16.9/dist/katex.min.css',
      type: 'text/css',
      integrity: 'sha384-n8MVd4RsNIU0tAv4ct0nTaAbDJwPJzDEaqSD1odI+WdtXRGWt2kTvGFasHpSy3SV',
      crossorigin: 'anonymous',
    },
  ],

  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  presets: [
    // Classic (Docs)
    [
      'classic',
      {
        docs: {
          sidebarPath: './sidebars.ts',
          routeBasePath: '/',
          remarkPlugins: [remarkMath],
          rehypePlugins: [rehypeKatex],
          // editUrl:
          //   'https://github.com/holistics/docs/edit/master/website/',
        },
        theme: {
          customCss: './src/css/custom.css',
        },
        // googleAnalytics: {
        //   trackingID: 'UA-47899822-3',
        // },
      } satisfies Preset.Options,
    ],
    // Redoc (API)
    [
      'redocusaurus',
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

  themeConfig: {
    // image: 'https://cdn.holistics.io/landing/home/og-img-23.png',
    colorMode: {
      defaultMode: 'light',
      disableSwitch: false,
      respectPrefersColorScheme: false,
    },
    hubspot: {
      accountId: 7231626,
    },
    tableOfContents: {
      minHeadingLevel: 2,
      maxHeadingLevel: 6,
    },
    prism: {
      // theme: PrismLight,
      // darkTheme: PrismDark,
      // additionalLanguages: ['ruby'],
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
    },
    algolia: {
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
  plugins: [
    process.env.NODE_ENV === 'development' && require.resolve('./plugins/dev-redirects'),
    path.resolve(__dirname, 'plugins', 'docusaurus-video-player'),
    // 2025-06-15: Huy disable this temporarily
    // [
    //   require.resolve('./plugins/changelog/index.js'),
    //   {
    //     blogTitle: 'Release Notes',
    //     blogDescription: 'Release Notes of Holistics.io',
    //     blogSidebarCount: 'ALL',
    //     blogSidebarTitle: 'Release Notes',
    //     routeBasePath: 'release-notes',
    //     showReadingTime: false,
    //     postsPerPage: 'ALL',
    //     archiveBasePath: null,
    //     feedOptions: {
    //       type: 'all',
    //       title: 'Release Notes',
    //       description: 'Release Notes of Holistics.io',
    //       copyright: `Copyright © ${new Date().getFullYear()} Holistics Software. All rights reserved.`,
    //       language: 'en',
    //     },
    //   },
    // ],
    'docusaurus-plugin-hubspot',
    [ path.resolve(__dirname, 'plugins', 'docusaurus-gtm-plugin'), { id: 'GTM-P8VLLZP', } ],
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
};

export default config;
