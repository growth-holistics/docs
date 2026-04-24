/**
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 *
 * Notes from Holistics (2025-06)
 * - This plugin is used to generate the changelog page.
 * - The changelog page is generated from the release-notes folder.
 * - This plugin is taken from this custom one: https://github.com/facebook/docusaurus/tree/main/website/src/plugins/changelog
 * - Modifications:
 *   - The configureWebpack function is modified to make it work, particularly the metadataPath.
 *   - Change from loading from CHANGELOG.md to loading from release-notes folder.
 *   - Publishes backlog permalinks via setGlobalData so the swizzled
 *     BlogSidebar can hide `roadmap_status: backlog` posts from the
 *     sidebar only (their pages/index/feed/sitemap stay intact).
 **/

import path from 'path';
import pluginContentBlog from '@docusaurus/plugin-content-blog';
import {aliasedSitePath, docuHash, normalizeUrl} from '@docusaurus/utils';

export {validateOptions} from '@docusaurus/plugin-content-blog';


const ChangelogPlugin: typeof pluginContentBlog =
  async function ChangelogPlugin(context, options) {
    const generateDir = path.join(context.siteDir, 'release-notes');
    const blogPlugin = await pluginContentBlog(context, {
      ...options,
      path: generateDir,
      id: 'changelog',
      blogListComponent: '@theme/ChangelogList',
      blogPostComponent: '@theme/ChangelogPage',
    });
    return {
      ...blogPlugin,
      name: 'changelog-plugin',

      async loadContent() {
        const content = (await blogPlugin.loadContent?.())!;

        content.blogPosts.forEach((post, index) => {
          const pageIndex = Math.floor(
            index / (options.postsPerPage as number),
          );
          // @ts-expect-error: TODO Docusaurus use interface declaration merging
          post.metadata.listPageLink = normalizeUrl([
            context.baseUrl,
            options.routeBasePath,
            pageIndex === 0 ? '/' : `/page/${pageIndex + 1}`,
          ]);
        });
        return content;
      },

      async contentLoaded(args) {
        await blogPlugin.contentLoaded?.(args);

        // Expose backlog permalinks for the sidebar swizzle to hide.
        // `unlisted: true` would also strip them from index/feed/sitemap.
        const backlogPermalinks = args.content.blogPosts
          .filter((post) => {
            const status = post.metadata.frontMatter?.roadmap_status;
            return (
              typeof status === 'string' &&
              status.trim().toLowerCase() === 'backlog'
            );
          })
          .map((post) => post.metadata.permalink);

        args.actions.setGlobalData({backlogPermalinks});
      },

      /**
       * Used to overwrite the metadata path of blog plugin to our folder.
       * (.docusaurus/changelog-plugin/default/)
       */
      configureWebpack(...args) {
        const config = blogPlugin.configureWebpack?.(...args)!;
        const pluginDataDirRoot = path.join(
          context.generatedFilesDir,
          'changelog-plugin', // generate to this folder
        );
        const dataDir = path.join(pluginDataDirRoot, 'default');

        // Redirect the metadata path to our folder
        // @ts-expect-error: unsafe but works
        const mdxLoader = config.module.rules[0].use[0];
        mdxLoader.options.metadataPath = (mdxPath: string) => {
          // Note that metadataPath must be the same/in-sync as
          // the path from createData for each MDX.
          const aliasedPath = aliasedSitePath(mdxPath, context.siteDir);
          return path.join(dataDir, `${docuHash(aliasedPath)}.json`);
        };

        if (config.resolve?.alias) {
          config.resolve.alias['~blog'] = pluginDataDirRoot;
        }

        return config;
      },

      getThemePath() {
        return './theme';
      },

      getPathsToWatch() {
        return [generateDir];
      },
    };
  };

export default ChangelogPlugin;
