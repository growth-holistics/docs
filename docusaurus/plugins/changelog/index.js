/**
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
/* eslint-disable import/no-extraneous-dependencies */

// Forked from: https://github.com/facebook/docusaurus/tree/v2.0.0-beta.17/website/src/plugins/changelog
// Update folder `src/plugins/changelog` if need to upgrade Docusaurus version

const path = require('path');
const pluginContentBlog = require('@docusaurus/plugin-content-blog');
const { aliasedSitePath, docuHash, normalizeUrl } = require('@docusaurus/utils');

/**
 * @param {import('@docusaurus/types').LoadContext} context
 * @returns {import('@docusaurus/types').Plugin}
 */
async function ChangelogPlugin(context, options) {
  const generateDir = path.join(context.siteDir, 'release-notes');
  const blogPlugin = await pluginContentBlog.default(context, {
    ...options,
    path: generateDir,
    id: 'changelog-plugin', // This needs to match the plugin name for imports
    blogListComponent: '@theme/ChangelogList',
    blogPostComponent: '@theme/ChangelogPage',
  });
  return {
    ...blogPlugin,
    name: 'changelog-plugin',
    async createData(content) {
      // Call the original createData method
      if (blogPlugin.createData) {
        return await blogPlugin.createData(content);
      }
      // If createData doesn't exist, return the content as-is
      return content;
    },
    async loadContent() {
      const content = await blogPlugin.loadContent();
      if (options.postsPerPage === 'ALL') {
        content.blogPosts.forEach((post) => {
          post.metadata.listPageLink = normalizeUrl([context.baseUrl, options.routeBasePath, '/']);
        });
      } else {
        content.blogPosts.forEach((post, index) => {
          const pageIndex = Math.floor(index / options.postsPerPage);
          post.metadata.listPageLink = normalizeUrl([
            context.baseUrl,
            options.routeBasePath,
            pageIndex === 0 ? '/' : `/page/${pageIndex + 1}`,
          ]);
        });
      }
      return content;
    },
    configureWebpack(...args) {
      const config = blogPlugin.configureWebpack(...args);
      const pluginDataDirRoot = path.join(context.generatedFilesDir, 'changelog-plugin', 'default');
      // Redirect the metadata path to our folder
      config.module.rules[0].use[1].options.metadataPath = (mdxPath) => {
        // Note that metadataPath must be the same/in-sync as
        // the path from createData for each MDX.
        const aliasedPath = aliasedSitePath(mdxPath, context.siteDir);

        return path.join(pluginDataDirRoot, `${docuHash(aliasedPath)}.json`);
      };
      
      // Add webpack alias to fix import paths
      config.resolve = config.resolve || {};
      config.resolve.alias = config.resolve.alias || {};
      config.resolve.alias['@site/.docusaurus/docusaurus-plugin-content-blog/changelog-plugin'] = 
        path.join(context.generatedFilesDir, 'changelog-plugin', 'default');
      
      return config;
    },
    getThemePath() {
      return path.join(__dirname, './theme');
    },
    getPathsToWatch() {
      // Don't watch the generated dir
      return [generateDir];
    },
  };
}

ChangelogPlugin.validateOptions = pluginContentBlog.validateOptions;

module.exports = ChangelogPlugin;
