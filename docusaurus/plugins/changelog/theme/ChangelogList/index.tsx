/**
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */

import React, {type ReactNode, useState} from 'react';
import clsx from 'clsx';
import {
  PageMetadata,
  HtmlClassNameProvider,
  ThemeClassNames,
} from '@docusaurus/theme-common';
import Link from '@docusaurus/Link';
import {usePluginData} from '@docusaurus/useGlobalData';
import ChevronIcon from '@site/src/components/icons/ChevronIcon';
import BlogLayout from '@theme/BlogLayout';
import BlogListPaginator from '@theme/BlogListPaginator';
import BlogPostItems from '@theme/BlogPostItems';
import SearchMetadata from '@theme/SearchMetadata';
import ChangelogItem from '@theme/ChangelogItem';
import ChangelogListHeader from '@theme/ChangelogList/Header';
import type {Props} from '@theme/BlogListPage';
import styles from './styles.module.css';

type UpcomingPost = {
  title: string;
  date: string;
  formattedDate: string;
  permalink: string;
  description: string;
};

const UPCOMING_VISIBLE_COUNT = 3;

function UpcomingReleases({items}: {items: UpcomingPost[]}): ReactNode {
  const [expanded, setExpanded] = useState(false);
  const hasMore = items.length > UPCOMING_VISIBLE_COUNT;
  const visibleItems = expanded ? items : items.slice(0, UPCOMING_VISIBLE_COUNT);
  const hiddenCount = items.length - UPCOMING_VISIBLE_COUNT;

  return (
    <section className={styles.upcomingSection}>
      <h2 className={styles.upcomingLabel}>Upcoming releases</h2>
      <ul className={styles.upcomingList}>
        {visibleItems.map((item) => (
          <li key={item.permalink} className={styles.upcomingItem}>
            <Link to={item.permalink} className={styles.upcomingItemLink}>
              {item.title}
            </Link>
          </li>
        ))}
      </ul>
      {hasMore && (
        <button
          type="button"
          className={styles.upcomingToggle}
          onClick={() => setExpanded((e) => !e)}
          aria-expanded={expanded}>
          <ChevronIcon
            className={clsx(styles.toggleIcon, expanded && styles.toggleIconExpanded)}
            size={14}
          />
          {expanded ? 'Show less' : `Show ${hiddenCount} more`}
        </button>
      )}
    </section>
  );
}

function ChangelogListMetadata(props: Props): ReactNode {
  const {metadata} = props;
  const {blogTitle, blogDescription} = metadata;
  return (
    <>
      <PageMetadata title={blogTitle} description={blogDescription} />
      <SearchMetadata tag="blog_posts_list" />
    </>
  );
}

function ChangelogListContent(props: Props): ReactNode {
  const {metadata, items, sidebar} = props;
  const {blogTitle} = metadata;
  const now = new Date();
  const publishedItems = items.filter(
    ({content}) => new Date((content as any).metadata.date) <= now,
  );

  const changelogData = usePluginData('changelog-plugin') as
    | {upcomingPosts?: UpcomingPost[]}
    | undefined;
  const upcomingPosts = changelogData?.upcomingPosts ?? [];
  const isFirstPage = metadata.previousPage == null;
  const showUpcoming = isFirstPage && upcomingPosts.length > 0;

  return (
    <BlogLayout sidebar={sidebar}>
      <ChangelogListHeader blogTitle={blogTitle} />
      {showUpcoming && <UpcomingReleases items={upcomingPosts} />}
      <BlogPostItems items={publishedItems} component={ChangelogItem} />
      <BlogListPaginator metadata={metadata} />
    </BlogLayout>
  );
}

export default function ChangelogList(props: Props): ReactNode {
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
