import React, {useState} from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import {NavbarSecondaryMenuFiller} from '@docusaurus/theme-common';
import {usePluginData} from '@docusaurus/useGlobalData';
import ChevronIcon from '@site/src/components/icons/ChevronIcon';
import styles from './styles.module.css';

const UPCOMING_LABEL = 'Upcoming releases';

function MobileCollapsibleGroup({group, isBacklog}) {
  const isUpcoming = group.title === UPCOMING_LABEL;
  const [collapsed, setCollapsed] = useState(isUpcoming);

  const titleContent = (
    <>
      {group.title}
      {isUpcoming && <span>{' '}({group.items.length})</span>}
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
          className={clsx('menu__link', styles.collapsibleTitle)}
          onClick={() => setCollapsed((c) => !c)}
          aria-expanded={!collapsed}>
          {titleContent}
        </button>
      ) : (
        <div className={clsx('menu__link', styles.groupTitle)}>
          {titleContent}
        </div>
      )}
      <ul
        className={clsx(
          'menu__list',
          'clean-list',
          styles.sidebarGroupItems,
          styles.groupItems,
          isUpcoming && (collapsed ? styles.groupItemsCollapsed : styles.groupItemsExpanded),
        )}>
        {group.items.map((item) => (
          <li
            key={item.permalink}
            className={clsx(
              'menu__list-item',
              isBacklog(item.permalink) && 'blog-sidebar-item-backlog',
            )}>
            <Link
              isNavLink
              to={item.permalink}
              className="menu__link"
              activeClassName="menu__link--active">
              {item.title}
            </Link>
          </li>
        ))}
      </ul>
    </li>
  );
}

function BlogSidebarMobileSecondaryMenu({sidebar}) {
  const changelogData = usePluginData('changelog-plugin');
  const backlogPermalinks = new Set(
    (changelogData && changelogData.backlogPermalinks) || [],
  );
  const isBacklog = (permalink) => backlogPermalinks.has(permalink);
  return (
    <ul className="menu__list">
      {/* BEGIN SWIZZLE */}
      {sidebar.groups && sidebar.groups.map((group) => (
        <MobileCollapsibleGroup key={group.title} group={group} isBacklog={isBacklog} />
      ))}
      {/* Only a new conditional logic is added to below block */}
      {!sidebar.groups && sidebar.items.map((item) => (
        <li
          key={item.permalink}
          className={clsx(
            'menu__list-item',
            isBacklog(item.permalink) && 'blog-sidebar-item-backlog',
          )}>
          <Link
            isNavLink
            to={item.permalink}
            className="menu__link"
            activeClassName="menu__link--active">
            {item.title}
          </Link>
        </li>
      ))}
      {/* END SWIZZLE */}
    </ul>
  );
}
export default function BlogSidebarMobile(props) {
  return (
    <NavbarSecondaryMenuFiller
      component={BlogSidebarMobileSecondaryMenu}
      props={props}
    />
  );
}
