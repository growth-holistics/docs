import React from 'react';
import Link from '@docusaurus/Link';
import {translate} from '@docusaurus/Translate';
import styles from './styles.module.css';

// Helper function to find the first link in a category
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

function ChartGlyph() {
  return (
    <svg
      className={styles.cardGlyph}
      viewBox="0 0 16 16"
      width="16"
      height="16"
      aria-hidden="true"
    >
      <rect x="1.5" y="8" width="3" height="6.5" rx="0.75" fill="currentColor" />
      <rect x="6.5" y="4.5" width="3" height="10" rx="0.75" fill="currentColor" opacity="0.7" />
      <rect x="11.5" y="1.5" width="3" height="13" rx="0.75" fill="currentColor" opacity="0.45" />
    </svg>
  );
}

function CardLayout({href, title, image}) {
  return (
    <Link href={href} className={styles.cardContainer}>
      <div className={styles.cardHeader}>
        <ChartGlyph />
        <span className={styles.cardTitle} title={title}>
          {title}
        </span>
      </div>
      {image && (
        <div className={styles.cardImage}>
          <img src={image} alt={title} loading="lazy" />
        </div>
      )}
    </Link>
  );
}

function CardCategory({item}) {
  const href = findFirstCategoryLink(item);
  // Unexpected: categories that don't have a link have been filtered upfront
  if (!href) {
    return null;
  }
  return (
    <CardLayout
      href={href}
      title={item.label}
      description={
        item.description ??
        translate(
          {
            message: '{count} items',
            id: 'theme.docs.DocCard.categoryDescription',
            description:
              'The default description for a category card in the generated index about how many items this category includes',
          },
          {count: item.items.length},
        )
      }
    />
  );
}

function CardLink({item}) {
  const customProps = item.customProps || {};
  const image = customProps.image;
  // Use fallback image if no image is defined
  const fallbackImage = 'https://cdn.holistics.io/product/reporting-custom-chart/thumbnail-20241112-393.png';
  const imageUrl = image || fallbackImage;

  return <CardLayout href={item.href} title={item.label} image={imageUrl} />;
}

export default function DocCard({item}) {
  switch (item.type) {
    case 'link':
      return <CardLink item={item} />;
    case 'category':
      return <CardCategory item={item} />;
    default:
      throw new Error(`unknown item type ${JSON.stringify(item)}`);
  }
}
