import React from 'react';
import {
  useCurrentSidebarCategory,
  filterDocCardListItems,
} from '@docusaurus/theme-common';
import {CardGrid, Card} from '@site/src/components/Layout';

const FALLBACK_IMAGE =
  'https://cdn.holistics.io/product/reporting-custom-chart/thumbnail-20241112-393.png';

// Drill into a category to find the first linkable page.
function findFirstCategoryLink(item) {
  if (item.href) {
    return item.href;
  }
  if (item.items) {
    for (const child of item.items) {
      const href = findFirstCategoryLink(child);
      if (href) {
        return href;
      }
    }
  }
  return null;
}

// Map a sidebar item (link or category) onto a layout-primitive <Card>, using the
// page's `sidebar_custom_props.image` as the card thumbnail.
function ChartCard({item}) {
  const href = item.type === 'category' ? findFirstCategoryLink(item) : item.href;
  if (!href) {
    return null;
  }
  const image = item.customProps?.image || FALLBACK_IMAGE;
  return (
    <Card
      title={item.label}
      href={href}
      media={{type: 'image', src: image}}
      mediaRatio="3 / 2"
    />
  );
}

// `useCurrentSidebarCategory` is a hook, so it can only run from a component body.
// When no explicit `items` are passed, defer to this wrapper to read the category.
function GalleryForCurrentSidebarCategory(props) {
  const category = useCurrentSidebarCategory();
  // Guard against an undefined category / items: `?? []` both avoids a crash and
  // breaks the `if (!items)` recursion (an empty array is truthy, so it renders
  // an empty grid instead of looping back into this wrapper).
  return <CustomChartGallery {...props} items={category?.items ?? []} />;
}

export default function CustomChartGallery(props) {
  const {items, cols = 3} = props;
  if (!items) {
    return <GalleryForCurrentSidebarCategory {...props} />;
  }
  const filteredItems = filterDocCardListItems(items);
  return (
    <CardGrid cols={cols}>
      {filteredItems.map((item, index) => (
        <ChartCard key={index} item={item} />
      ))}
    </CardGrid>
  );
}
