import React from 'react';
import clsx from 'clsx';
import {
  useCurrentSidebarCategory,
  filterDocCardListItems,
} from '@docusaurus/theme-common';
import CustomChartCard from '../CustomChartCard';
function DocCardListForCurrentSidebarCategory({className}) {
  const category = useCurrentSidebarCategory();
  return <DocCardList items={category.items} className={className} />;
}
export default function DocCardList(props) {
  const {items, className} = props;
  if (!items) {
    return <DocCardListForCurrentSidebarCategory {...props} />;
  }
  const filteredItems = filterDocCardListItems(items);
  return (
    <section className={clsx('row', className)}>
      {filteredItems.map((item, index) => {
        const frontMatter = item.frontMatter || {};
        const image = frontMatter.image;
        console.log(frontMatter);

        return (
          <div key={index} className="col col--3 margin-bottom--md" style={{paddingLeft: '0.5rem', paddingRight: '0.5rem'}}>
            <CustomChartCard item={item} image={image} />
          </div>
        );
      })}
    </section>
  );
}