import React from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import isInternalUrl from '@docusaurus/isInternalUrl';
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

function CardContainer({href, children}) {
  return (
    <Link
      href={href}
      className={styles.cardContainer}>
      {children}
    </Link>
  );
}

function CardLayout({href, icon, title, description, image}) {
  return (
    <CardContainer href={href}>
      {image && (
        <div className={styles.cardImage}>
          <img 
            src={image} 
            alt={title} 
            style={{ 
              cursor: 'pointer',
              pointerEvents: 'none' // Prevent image from capturing clicks
            }}
          />
        </div>
      )}
      <a className={styles.cardTitle}>{title}</a>
    </CardContainer>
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
      icon="🗃️"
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

function CardLink({ item }) {
  const icon = isInternalUrl(item.href) ? '📄️' : '🔗';
  const customProps = item.customProps || {};
  const image = customProps.image;
  // Use fallback image if no image is defined
  const fallbackImage = 'https://cdn.holistics.io/product/reporting-custom-chart/thumbnail-20241112-393.png';
  const imageUrl = image || fallbackImage;

  return (
    <CardLayout
      href={item.href}
      icon={icon}
      title={item.label}
      description={item.description}
      image={imageUrl}
    />
  );
}

export default function DocCard({item}) {
  switch (item.type) {
    case 'link':
      return <CardLink item={item}  />;
    case 'category':
      return <CardCategory item={item} />;
    default:
      throw new Error(`unknown item type ${JSON.stringify(item)}`);
  }
}
