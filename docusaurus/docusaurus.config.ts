import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';
import path from 'path';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';

const config: Config = {
  title: 'Holistics Docs (4.0)',
  tagline: 'Documentation for Holistics - Self-service BI Platform',
  url: 'https://docs.holistics.io',
  baseUrl: '/',
  favicon: 'img/favicon.ico', //Tab Logo
  organizationName: 'holistics', // Usually your GitHub org/user name.
  projectName: 'docs', // Usually your repo name.

  onBrokenLinks: 'throw',

  scripts: [ { src: '/js/tracking.js', async: false, }, ],
  stylesheets: [
    "https://fonts.googleapis.com/icon?family=Material+Icons",
    {
      href: 'https://cdn.jsdelivr.net/npm/katex@0.16.9/dist/katex.min.css',
      type: 'text/css',
      integrity: 'sha384-n8MVd4RsNIU0tAv4ct0nTaAbDJwPJzDEaqSD1odI+WdtXRGWt2kTvGFasHpSy3SV',
      crossorigin: 'anonymous',
    },
  ],
  i18n: { defaultLocale: 'en', locales: ['en'], },

  future: {
    faster: {
      swcJsLoader: true,           // Use SWC to transpile JS (instead of Babel)
      swcJsMinimizer: true,        // Use SWC to minify JS (instead of Terser)
      swcHtmlMinimizer: true,      // Use SWC to minify HTML
      lightningCssMinimizer: true, // Use Lightning CSS to minify CSS
      rspackBundler: true,         // Re-enabled after fixing CodeTabs component
      mdxCrossCompilerCache: true, // Re-enabled after fixing CodeTabs component
    },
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
          docItemComponent: "@theme/ApiItem",
        },

        blog: false, // Disable blog plugin

        theme: {
          customCss: [
            './src/css/custom.css',
            './src/css/sidebar.css',
            './src/css/docimage.css',
          ],
        },
        // googleAnalytics: {
        //   trackingID: 'UA-47899822-3',
        // },
      } satisfies Preset.Options,
    ],
  ],

  markdown: {
    mermaid: true,
  },

  themes: ["docusaurus-theme-openapi-docs", "@docusaurus/theme-mermaid"],

  themeConfig: {
    // image: 'https://cdn.holistics.io/landing/home/og-img-23.png',
    colorMode: {
      defaultMode: 'light',
      disableSwitch: false,
      respectPrefersColorScheme: false,
    },
    languageTabs: [
      {
        highlight: "bash",
        language: "curl",
        logoClass: "bash",
        label: "cURL",
      },
      {
        highlight: "python",
        language: "python",
        logoClass: "python",
        label: "Python",
      },
      {
        highlight: "javascript",
        language: "nodejs",
        logoClass: "nodejs",
        label: "Node.js",
      },
      {
        highlight: "php",
        language: "php",
        logoClass: "php",
        label: "PHP",
      },
    ],
    hubspot: {
      accountId: 7231626,
    },
    tableOfContents: {
      minHeadingLevel: 2,
      maxHeadingLevel: 6,
    },
    prism: {
      additionalLanguages: ['ruby'],
      theme: require('./src/prism/prismLight'),
      darkTheme: require('./src/prism/prismDark'),
      magicComments: [
        {
          className: 'theme-code-block-highlighted-line',
          line: 'highlight-next-line',
          block: {start: 'highlight-start', end: 'highlight-end'},
        },
        {
          className: 'theme-code-block-highlighted-line-gray',
          line: 'highlight-gray-next-line',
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
      logo: {
        alt: 'Holistics',
        href: 'https://holistics.io',
        src: 'img/logo.svg',
        srcDark: 'img/logo-dark.svg',
      },
      items: [
        {
          to: '/docs/',
          // Docs tab matches /docs/, /as-code/, /tutorials/, /guides/, /best-practices/, /faqs/
          // Excludes /docs/charts, /docs/visualizations (Visualizations tab) and admin paths (Admin tab).
          activeBaseRegex: '^/((docs(?!/charts|/visualizations|/authentication|/access-control|/admin|/billing-and-subscriptions|/customer-support|/security-compliance|/monitoring|/jobs|/performance|/settings|/user-management|/user-authentication|/two-factor-authentication|/user-types|/user-attributes|/workspaces|/restrict-access-by-ip|/impersonation-mode|/enterprise-features|/account-setting|/data-retention-period|/data-centers|/job-queues-and-workers|/data-caching|/investigate-and-troubleshoot-dw-issues))|as-code|tutorials|best-practices|faqs|guides(?!/performance|/jobs|/using-user-attributes-in-aml))',
          label: 'Docs',
          position: 'left',
        },
        {
          to: '/api/',
          label: 'API',
          activeBasePath: 'api',
          position: 'left',
        },
        {
          to: '/embedded/',
          label: 'Embedding',
          activeBasePath: 'embedded',
          position: 'left'
        },
        {
          to: '/docs/visualizations/',
          activeBaseRegex: 'docs/(charts|visualizations)',
          label: 'Visualizations',
          position: 'left',
        },
        {
          to: '/docs/settings',
          label: 'Admin',
          activeBaseRegex: '^/(docs/(authentication|access-control|admin|billing-and-subscriptions|customer-support|security-compliance|monitoring|jobs|performance|settings|user-management|user-authentication|two-factor-authentication|user-types|user-attributes|workspaces|restrict-access-by-ip|impersonation-mode|enterprise-features|account-setting|data-retention-period|data-centers|job-queues-and-workers|data-caching|investigate-and-troubleshoot-dw-issues)|guides/(performance|jobs|using-user-attributes-in-aml))',
          position: 'left',
        },
        { 
          to: '/release-notes',
          label: 'Release Notes',
          position: 'left' 
        },
        {
          to: '/roadmap',
          label: 'Roadmap',
          position: 'left',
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
      style: 'light',
      links: [],
      copyright: `Copyright © ${new Date().getFullYear()} Holistics Data.`,
    },
  },
  plugins: [
    process.env.NODE_ENV === 'development' && require.resolve('./plugins/dev-redirects'),
    path.resolve(__dirname, 'plugins', 'docusaurus-video-player'),
    [
      'docusaurus-plugin-openapi-docs',
      {
        id: "api",
        docsPluginId: "classic",
        config: {
          holisticsApi: {
            specPath: "static/api/v2.yml",
            outputDir: "docs/api/v2/reference",
            sidebarOptions: {
              groupPathsBy: "tag",
              categoryLinkSource: "tag",
            },
          },
        },
      },
    ],
    './plugins/roadmap/index.ts',
    [
      './plugins/changelog/index.ts',
      {
        blogTitle: "What's New",
        blogDescription: 'Release Notes of Holistics.io',
        blogSidebarCount: 'ALL',
        blogSidebarTitle: 'Release Notes',
        routeBasePath: '/release-notes',
        showReadingTime: false,
        postsPerPage: 10,
        archiveBasePath: null,
        onUntruncatedBlogPosts: 'ignore',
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

    [ path.resolve(__dirname, 'plugins', 'docusaurus-gtm-plugin'), { id: 'GTM-P8VLLZP', } ],
    path.resolve(__dirname, 'plugins', 'docusaurus-image-zoom'),
    // Patch openapi-theme schema.js to add null guards for allof-merge bug
    function patchOpenapiThemeSchema() {
      return {
        name: 'patch-openapi-theme-schema',
        configureWebpack() {
          return {
            resolve: {
              alias: {
                'docusaurus-theme-openapi-docs/lib/markdown/schema':
                  path.resolve(__dirname, 'src/patches/openapi-theme-schema.js'),
              },
            },
          };
        },
      };
    },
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
    ['docusaurus-plugin-llms', {
      generateMarkdownFiles: true,
      preserveDirectoryStructure: true,
      excludeImports: true,
      removeDuplicateHeadings: true,
    }],
  ].filter(Boolean),
};

export default config;
