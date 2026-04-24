import React from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import {translate} from '@docusaurus/Translate';
import {usePluginData} from '@docusaurus/useGlobalData';
import styles from './styles.module.css';

export default function BlogSidebarDesktop({sidebar}) {
  // Hide `roadmap_status: backlog` posts from the sidebar only; they stay
  // listed on the index, feed, sitemap, and keep their own page.
  const changelogData = usePluginData('changelog-plugin');
  const backlogPermalinks = new Set(
    (changelogData && changelogData.backlogPermalinks) || [],
  );
  const isBacklog = (permalink) => backlogPermalinks.has(permalink);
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
              <div className={styles.sidebarGroupTitle}>
                {group.title}
              </div>
              <div style={{paddingRight: 8, marginBottom: 16 }}>
                {group.items.map((item) => (
                  <li
                    key={item.permalink}
                    className={clsx(
                      styles.sidebarItem,
                      isBacklog(item.permalink) && 'blog-sidebar-item-backlog',
                    )}>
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
            <li
              key={item.permalink}
              className={clsx(
                styles.sidebarItem,
                isBacklog(item.permalink) && 'blog-sidebar-item-backlog',
              )}>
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
