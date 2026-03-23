import React from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import {translate} from '@docusaurus/Translate';
import styles from './styles.module.css';

export default function BlogSidebarDesktop({sidebar}) {
  return (
    <aside className="col col--3">
      <nav
        className={clsx(styles.sidebar, 'thin-scrollbar')}
        aria-label={translate({
          id: 'theme.blog.sidebar.navAriaLabel',
          message: 'Blog recent posts navigation',
          description: 'The ARIA label for recent posts in the blog sidebar',
        })}>
        <Link to="/release-notes" className={clsx(styles.sidebarItemTitle, 'margin-bottom--md')} style={{display: 'block'}}>
          {sidebar.title}
        </Link>
        <ul className={clsx(styles.sidebarItemList, 'clean-list')}>
          {/* BEGIN SWIZZLE */}
          {sidebar.groups && sidebar.groups.map((group) => (
            <div key={group.title}>
              <div
                className={styles.sidebarItemLink}
                style={{ color: 'var(--docsearch-muted-color)', marginTop: 24, fontWeight: 600 }}
              >
                {group.title}
              </div>
              <div style={{paddingRight: 8, marginBottom: 16 }}>
                {group.items.map((item) => (
                  <li key={item.permalink} className={styles.sidebarItem}>
                    <Link
                      isNavLink
                      to={item.permalink}
                      className={styles.sidebarItemLink}
                      activeClassName={styles.sidebarItemLinkActive}>
                      {item.title}
                    </Link>
                  </li>
                ))}
              </div>
            </div>
          ))}
          {/* Only a new conditional logic is added to below block */}
          {!sidebar.groups && sidebar.items.map((item) => (
            <li key={item.permalink} className={styles.sidebarItem}>
              <Link
                isNavLink
                to={item.permalink}
                className={styles.sidebarItemLink}
                activeClassName={styles.sidebarItemLinkActive}>
                {item.title}
              </Link>
            </li>
          ))}
          {/* END SWIZZLE */}
        </ul>
      </nav>
    </aside>
  );
}
