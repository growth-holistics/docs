import React from 'react';
import {useWindowSize} from '@docusaurus/theme-common';
import BlogSidebarDesktop from '@theme/BlogSidebar/Desktop';
import BlogSidebarMobile from '@theme/BlogSidebar/Mobile';

/** BEGIN SWIZZLE */
function groupSidebarByMonth(sidebar) {
  const groups = {
    New: [],
  };
  const regex = /^\/release-notes\/(\d{4}-\d{2})-/
  sidebar.items.forEach(item => {
    const { permalink } = item;
    const match = regex.exec(permalink);
    if (match && match[1]) {
      const month = match[1];
      if (!groups[month]) groups[month] = [];
      groups[month].push(item);
    } else {
      groups['New'].push(item);
    }
  });

  const sortedGroupTitles = Object.keys(groups).filter(g => g !== 'New').sort().reverse();
  const sortedGroups = ['New'].concat(sortedGroupTitles).map(title => (
    {
      title,
      items: groups[title],
    }
  )).filter(g => !!g.items.length);

  /**
   * NOTE: we are keeping **both** `groups` and the original `items`.
   * So that if our swizzled codes forget to handle `groups` somewhere, the original codes can still handle `items`.
   */
  return {
    ...sidebar,
    groups: sortedGroups,
  };
}
/** END SWIZZLE */

export default function BlogSidebar({sidebar}) {
  const windowSize = useWindowSize();
  if (!sidebar?.items.length) {
    return null;
  }

  /** BEGIN SWIZZLE */
  sidebar = groupSidebarByMonth(sidebar);
  /** END SWIZZLE */

  // Mobile sidebar doesn't need to be server-rendered
  if (windowSize === 'mobile') {
    return <BlogSidebarMobile sidebar={sidebar} />;
  }
  return <BlogSidebarDesktop sidebar={sidebar} />;
}
