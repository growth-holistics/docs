/**
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */

import React, {type ReactNode} from 'react';
import {useBlogPost} from '@docusaurus/plugin-content-blog/client';

import BlogPostItemHeaderTitle from '@theme/BlogPostItem/Header/Title';
import {useDateTimeFormat} from '@docusaurus/theme-common/internal';
import ChangelogItemHeaderAuthors from '@theme/ChangelogItem/Header/Authors';

import styles from './styles.module.css';

const LABEL_COLORS: Record<string, string> = {
  'new-feature': styles.labelNewFeature,
  'enhancement': styles.labelEnhancement,
  'update': styles.labelUpdate,
};

function ChangelogLabels() {
  const {metadata} = useBlogPost();
  const tags = metadata.tags;
  if (!tags || tags.length === 0) return null;

  return (
    <div className={styles.labels}>
      {tags.map((tag) => {
        const key = typeof tag === 'string' ? tag : tag.label;
        const colorClass = LABEL_COLORS[key.toLowerCase()] || styles.labelDefault;
        return (
          <span key={key} className={`${styles.label} ${colorClass}`}>
            {key.replace(/-/g, ' ')}
          </span>
        );
      })}
    </div>
  );
}

function ChangelogDateBadge() {
  const {metadata} = useBlogPost();
  const roadmapStatus =
    typeof metadata.frontMatter?.roadmap_status === 'string'
      ? metadata.frontMatter.roadmap_status.trim().toLowerCase()
      : null;
  const postDate = new Date(metadata.date);
  const isFutureDate = postDate > new Date();
  const dateTimeFormat = useDateTimeFormat({
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  });

  let label: string;
  if (roadmapStatus === 'backlog') {
    label = 'Planned';
  } else if (isFutureDate) {
    label = 'Upcoming';
  } else {
    label = dateTimeFormat.format(postDate);
  }

  return (
    <div className="margin-vert--md">
      <span className={styles.dateBadge}>
        <svg xmlns="https://www.w3.org/2000/svg" viewBox="0 0 24 24" width="14" height="14" className={styles.dateBadgeIcon}>
          <g fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M2 12c0-3.771 0-5.657 1.172-6.828S6.229 4 10 4h4c3.771 0 5.657 0 6.828 1.172S22 8.229 22 12v2c0 3.771 0 5.657-1.172 6.828S17.771 22 14 22h-4c-3.771 0-5.657 0-6.828-1.172S2 17.771 2 14z"/>
            <path strokeLinecap="round" d="M7 4V2.5M17 4V2.5M2.5 9h19"/>
          </g>
        </svg>
        {label}
      </span>
    </div>
  );
}

// Reduce changelog title size
function ChangelogTitle() {
  const {isBlogPostPage} = useBlogPost();
  return (
    <BlogPostItemHeaderTitle
      className={isBlogPostPage ? styles.changelogItemTitlePage : styles.changelogItemTitleList}
    />
  );
}

export default function ChangelogItemHeader(): ReactNode {
  return (
    <header>
      <ChangelogDateBadge />
      <ChangelogTitle />
      <ChangelogLabels />
      <ChangelogItemHeaderAuthors />
    </header>
  );
}
