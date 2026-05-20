import React, {useState} from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import {translate} from '@docusaurus/Translate';
import {usePluginData} from '@docusaurus/useGlobalData';
import {useLocation} from '@docusaurus/router';
import ChevronIcon from '@site/src/components/icons/ChevronIcon';
import styles from './styles.module.css';

const UPCOMING_LABEL = 'Upcoming releases';

function CollapsibleGroup({group, isBacklog}) {
  const isUpcoming = group.title === UPCOMING_LABEL;
  const {pathname} = useLocation();
  const normalize = (p) => p.replace(/\/$/, '');
  const containsActive = group.items.some(
    (item) => normalize(item.permalink) === normalize(pathname),
  );
  const [collapsed, setCollapsed] = useState(isUpcoming && !containsActive);

  const titleContent = (
    <>
      {group.title}
      {isUpcoming && <span>({group.items.length})</span>}
      {isUpcoming && (
        <ChevronIcon
          className={clsx(styles.collapseIcon, collapsed && styles.collapseIconCollapsed)}
          size={12}
        />
      )}
    </>
  );

  return (
    <li className={styles.sidebarGroup}>
      {isUpcoming ? (
        <button
          type="button"
          className={clsx(styles.sidebarGroupTitle, styles.sidebarGroupTitleCollapsible)}
          onClick={() => setCollapsed((c) => !c)}
          aria-expanded={!collapsed}>
          {titleContent}
        </button>
      ) : (
        <div className={styles.sidebarGroupTitle}>{titleContent}</div>
      )}
      <ul
        className={clsx(
          styles.sidebarGroupItems,
          styles.groupItems,
          isUpcoming && (collapsed ? styles.groupItemsCollapsed : styles.groupItemsExpanded),
          'clean-list',
        )}>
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
      </ul>
    </li>
  );
}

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
            <CollapsibleGroup key={group.title} group={group} isBacklog={isBacklog} />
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
