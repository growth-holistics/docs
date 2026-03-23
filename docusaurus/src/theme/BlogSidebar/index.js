import React from 'react';
import {useWindowSize} from '@docusaurus/theme-common';
import BlogSidebarDesktop from '@theme/BlogSidebar/Desktop';
import BlogSidebarMobile from '@theme/BlogSidebar/Mobile';

/** BEGIN SWIZZLE */
function groupSidebarByMonth(sidebar) {

  const UPCOMING_LABEL = "Upcoming / Experimental";

  const groups = {};
  groups[UPCOMING_LABEL] = [];

  const now = new Date();

  sidebar.items.forEach(item => {
    const itemDate = new Date(item.date);
    if (itemDate > now) {
      groups[UPCOMING_LABEL].push(item);
    } else {
      const month = `${itemDate.getFullYear()}-${String(itemDate.getMonth() + 1).padStart(2, '0')}`;
      if (!groups[month]) groups[month] = [];
      groups[month].push(item);
    }
  });

  const sortedGroupTitles = Object.keys(groups).filter(g => g !== UPCOMING_LABEL).sort().reverse();
  const sortedGroups = [UPCOMING_LABEL].concat(sortedGroupTitles).map(title => (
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
