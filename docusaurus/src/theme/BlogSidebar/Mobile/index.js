import React from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import {NavbarSecondaryMenuFiller} from '@docusaurus/theme-common';
import {usePluginData} from '@docusaurus/useGlobalData';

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
        <div key={group.title}>
          <div
            className="menu__link"
            style={{ color: 'var(--docsearch-muted-color)' }}
          >
            {group.title}
          </div>
          <div style={{ paddingLeft: 12, paddingRight: 8, marginBottom: 12 }}>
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
          </div>
        </div>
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
