/**
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */

import React, {type ReactNode} from 'react';
import {useBlogPost} from '@docusaurus/plugin-content-blog/client';

import BlogPostItemHeaderTitle from '@theme/BlogPostItem/Header/Title';
import BlogPostItemHeaderInfo from '@theme/BlogPostItem/Header/Info';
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
  const {metadata} = useBlogPost();
  const isFutureDate = new Date(metadata.date) > new Date();

  return (
    <header>
      {isFutureDate ? (
        <div className="margin-vert--md" style={{fontSize: '0.9rem'}}>
          Upcoming
        </div>
      ) : (
        <BlogPostItemHeaderInfo />
      )}
      <ChangelogTitle />
      <ChangelogLabels />
      <ChangelogItemHeaderAuthors />
    </header>
  );
}
