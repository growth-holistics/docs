import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';
import path from 'path';
import fs from 'fs';
import yaml from 'js-yaml';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';

// DPA token substitutions. The DPA is authored once with %%CONTACT%% / %%SIGNATORY%%
// tokens; the public site always renders the redacted `web` profile so no real
// emails or signatory details are shipped. The `legal` profile is used only by
// the export pipeline (scripts/export-dpa.mjs), never here.
const dpaVars = yaml.load(
  fs.readFileSync(
    path.resolve(__dirname, 'docs/docs/legal/_dpa.vars.yml'),
    'utf8',
  ),
) as Record<
  | 'contact'
  | 'contact_name'
  | 'contact_position'
  | 'contact_email'
  | 'signatory',
  { web: string; legal: string }
>;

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
          // Keep the Docusaurus defaults, plus AGENTS.md files: those are
          // internal guidance for coding agents, not documentation pages, so
          // they must not be routed/published.
          exclude: [
            '**/_*.{js,jsx,ts,tsx,md,mdx}',
            '**/_*/**',
            '**/*.test.{js,jsx,ts,tsx}',
            '**/__tests__/**',
            '**/AGENTS.md',
          ],
          remarkPlugins: [remarkMath],
          rehypePlugins: [rehypeKatex],
          docItemComponent: "@theme/ApiItem",
          sidebarItemsGenerator: async function (args) {
            const items = await args.defaultSidebarItemsGenerator(args);
            // The library category links to its index doc directly (like the
            // Dynamic Content Blocks gallery); drop it from the item list so
            // it doesn't also appear as a separate "Overview" entry.
            return items.filter(
              (item) =>
                !(item.type === 'doc' && item.id === 'docs/charts/custom-charts/library/index'),
            );
          },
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
    // Inject the redacted (web) DPA values at build time. Runs on raw file
    // content before MDX parsing, so the real values never reach the browser.
    preprocessor: ({filePath, fileContent}) => {
      if (!filePath.includes('/legal/')) return fileContent;
      return fileContent
        .replace(/%%CONTACT_NAME%%/g, dpaVars.contact_name.web)
        .replace(/%%CONTACT_POSITION%%/g, dpaVars.contact_position.web)
        .replace(/%%CONTACT_EMAIL%%/g, dpaVars.contact_email.web)
        .replace(/%%CONTACT%%/g, dpaVars.contact.web)
        .replace(/%%SIGNATORY%%/g, dpaVars.signatory.web);
    },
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
          activeBaseRegex: '^/((docs(?!/charts|/visualizations|/authentication|/access-control|/admin|/billing-and-subscriptions|/customer-support|/security-compliance|/monitoring|/jobs|/performance|/integrations))|as-code|tutorials|best-practices|faqs|guides)',
          label: 'Docs',
          position: 'left',
        },
        {
          type: 'docSidebar',
          sidebarId: 'admin',
          label: 'Admin',
          position: 'left',
        },
        {
          type: 'docSidebar',
          sidebarId: 'api',
          label: 'API',
          position: 'left',
        },
        {
          type: 'docSidebar',
          sidebarId: 'embedded',
          label: 'Embedding',
          position: 'left'
        },
        {
          type: 'docSidebar',
          sidebarId: 'reference',
          label: 'Reference',
          position: 'left',
        },
        {
          type: 'docSidebar',
          sidebarId: 'visualizations',
          label: 'Visualizations',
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
      preserveDirectoryStructure: false,
      excludeImports: true,
      removeDuplicateHeadings: true,
      // Keep internal-only files out of the generated markdown/llms output so
      // they are never published: AGENTS.md (agent guidance) and any
      // underscore-prefixed partial/notes file (e.g. _sub-processor-
      // classification-notes.md). The docs plugin already excludes both from
      // routing; this mirrors that for the raw .md the llms plugin emits.
      ignoreFiles: ['**/AGENTS.md', '**/_*.md'],
    }],
    path.resolve(__dirname, 'plugins', 'markdown-queryable'),
  ].filter(Boolean),
};

export default config;
