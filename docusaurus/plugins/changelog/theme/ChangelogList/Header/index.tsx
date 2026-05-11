/**
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */

import React, {type ReactNode} from 'react';
import Translate from '@docusaurus/Translate';
import Link from '@docusaurus/Link';
import Heading from '@theme/Heading';
import styles from './styles.module.css';

function LinkedInLink() {
  return (
    <Link href="https://www.linkedin.com/company/holistics-software/" className={styles.linkedin}>
      <b>LinkedIn</b>
    </Link>
  );
}

function XLink() {
  return (
    <Link href="https://x.com/holistics_bi" className={styles.x}>
      <b>X</b>
    </Link>
  );
}

function NewsletterLink() {
  return (
    <Link href="https://form.jotform.com/230372117102440" className={styles.newsletter}>
      Subscribe to our product newsletter →
    </Link>
  );
}

function RssLink() {
  return (
    <Link href="./rss.xml" className={styles.rss}>
      <b>
        <Translate id="changelog.description.rssLink">RSS feeds</Translate>
      </b>
      <svg
        style={{
          fill: '#f26522',
          position: 'relative',
          left: 4,
          top: 1,
          marginRight: 8,
        }}
        xmlns="https://www.w3.org/2000/svg"
        width="16"
        height="16"
        viewBox="0 0 24 24">
        <path d="M6.503 20.752c0 1.794-1.456 3.248-3.251 3.248-1.796 0-3.252-1.454-3.252-3.248 0-1.794 1.456-3.248 3.252-3.248 1.795.001 3.251 1.454 3.251 3.248zm-6.503-12.572v4.811c6.05.062 10.96 4.966 11.022 11.009h4.817c-.062-8.71-7.118-15.758-15.839-15.82zm0-3.368c10.58.046 19.152 8.594 19.183 19.188h4.817c-.03-13.231-10.755-23.954-24-24v4.812z" />
      </svg>
    </Link>
  );
}

export default function ChangelogListHeader({
  blogTitle,
}: {
  blogTitle: string;
}): ReactNode {
  return (
    <header style={{borderBottom: '0.5px solid rgba(0,0,0,0.2)', paddingBottom: '1.5rem', marginBottom: '3rem'}}>
      <img src="https://media.holistics.io/ee65cb5e-hai-reading.gif" alt="" style={{width: 88, height: 88, marginBottom: 8, transform: 'rotate(-5deg)'}} />
      <Heading as="h1">
        {blogTitle}
      </Heading>
      <p style={{lineHeight: '1.8'}}>
        Keep track of the latest features, improvements, and fixes in Holistics.
        <br />
        <Translate
          id="changelog.description"
          values={{
            linkedinLink: <LinkedInLink />,
            xLink: <XLink />,
            rssLink: <RssLink />,
          }}>
          {
            'Follow Holistics on {linkedinLink} and {xLink}.'
          }
        </Translate>
        <br />
        <NewsletterLink />
      </p>
    </header>
  );
}
