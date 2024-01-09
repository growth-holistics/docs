import React from 'react';
import Link from '@docusaurus/Link';
import {NavbarSecondaryMenuFiller} from '@docusaurus/theme-common';
function BlogSidebarMobileSecondaryMenu({sidebar}) {
  return (
    <ul className="menu__list">
      {/* BEGIN SWIZZLE */}
      {sidebar.groups && sidebar.groups.map((item) => (
        <li key={item.title} className="menu__list-item">
          <div
            className="menu__link"
            style={{ color: 'var(--docsearch-muted-color)' }}
          >
            {item.title}
          </div>
          <div style={{ paddingLeft: 12, paddingRight: 8}}>
            {item.items.map((item) => (
              <li key={item.permalink} className="menu__list-item">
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
        </li>
      ))}
      {/* Only a new conditional logic is added to below block */}
      {!sidebar.groups && sidebar.items.map((item) => (
        <li key={item.permalink} className="menu__list-item">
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
