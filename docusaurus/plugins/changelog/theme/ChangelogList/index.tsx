// import React from 'react';
// import clsx from 'clsx';
// // eslint-disable-next-line import/no-extraneous-dependencies
// import {MDXProvider} from '@mdx-js/react';
// import Link from '@docusaurus/Link';
// import {useBaseUrlUtils} from '@docusaurus/useBaseUrl';
// import {blogPostContainerID} from '@docusaurus/utils-common';
// import MDXComponents from '@theme/MDXComponents';
// import type {Props} from '@theme/BlogPostItem';

// import styles from './styles.module.css';
// import { checkIsInIframe } from '../utils';

// export default function ChangelogItem(props: Props): JSX.Element {
//   const {withBaseUrl} = useBaseUrlUtils();
//   const {
//     children,
//   } = props;

//   const TitleHeading = 'h2';

//   // Check to open link in new tab if this page is displayed in iframe
//   const isInIframe = checkIsInIframe();
//   const targetValue = isInIframe ? '_blank' : '_self';

//   return (
//     <article
//       className={'margin-bottom--md'}
//       itemProp="blogPost"
//       itemScope
//       itemType="http://schema.org/BlogPosting">
//       <header>
//         <TitleHeading
//           className={clsx(
//             styles.blogPostTitle,
//           )}
//           itemProp="headline">
//         </TitleHeading>
//         <div className={clsx(styles.blogPostData, 'margin-vert--md')}>
//         </div>
//       </header>

//       <div
//         // This ID is used for the feed generation to locate the main content
//         id={undefined}
//         className="markdown"
//         itemProp="articleBody">
//           <MDXProvider components={MDXComponents}>{children}</MDXProvider>
//       </div>
//     </article>
//   );
// }

/**
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */

import React from 'react';
import clsx from 'clsx';
import {
  PageMetadata,
  HtmlClassNameProvider,
  ThemeClassNames,
} from '@docusaurus/theme-common';
import BlogLayout from '@theme/BlogLayout';
import BlogListPaginator from '@theme/BlogListPaginator';
import BlogPostItems from '@theme/BlogPostItems';
import SearchMetadata from '@theme/SearchMetadata';
import ChangelogItem from '@theme/ChangelogItem';
import type {Props} from '@theme/BlogListPage';

function ChangelogListMetadata(props: Props): JSX.Element {
  const {metadata} = props;
  const {blogTitle, blogDescription} = metadata;
  return (
    <>
      <PageMetadata title={blogTitle} description={blogDescription} />
      <SearchMetadata tag="blog_posts_list" />
    </>
  );
}

function ChangelogListContent(props: Props): JSX.Element {
  const {metadata, items, sidebar} = props;
  const {blogTitle} = metadata;
  return (
    <BlogLayout sidebar={sidebar}>
      <BlogPostItems items={items} component={ChangelogItem} />
      <BlogListPaginator metadata={metadata} />
    </BlogLayout>
  );
}

export default function ChangelogList(props: Props): JSX.Element {
  return (
    <HtmlClassNameProvider
      className={clsx(
        ThemeClassNames.wrapper.blogPages,
        ThemeClassNames.page.blogListPage,
      )}>
      <ChangelogListMetadata {...props} />
      <ChangelogListContent {...props} />
    </HtmlClassNameProvider>
  );
}
