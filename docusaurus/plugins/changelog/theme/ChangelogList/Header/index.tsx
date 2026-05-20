/**
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */

import React, {type ReactNode} from 'react';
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
      Product newsletter
    </Link>
  );
}

export default function ChangelogListHeader({
  blogTitle,
}: {
  blogTitle: string;
}): ReactNode {
  return (
    <header style={{paddingBottom: '1rem', marginBottom: '1rem'}}>
      <img src="https://media.holistics.io/ee65cb5e-hai-reading.gif" alt="" style={{width: 88, height: 88, marginBottom: 8, transform: 'rotate(-5deg)'}} />
      <Heading as="h1">
        {blogTitle}
      </Heading>
      <p style={{lineHeight: '1.8'}}>
        Keep track of the latest features, improvements, and fixes in Holistics.
        <br />
        Follow every release on <LinkedInLink />{' · '}<XLink />{' · '}<span style={{fontWeight: 600}}><NewsletterLink /></span>.
      </p>
    </header>
  );
}
