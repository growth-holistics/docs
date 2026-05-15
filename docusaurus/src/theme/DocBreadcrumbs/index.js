import React from 'react';
import clsx from 'clsx';
import {ThemeClassNames} from '@docusaurus/theme-common';
import {useSidebarBreadcrumbs} from '@docusaurus/plugin-content-docs/client';
import {useHomePageRoute} from '@docusaurus/theme-common/internal';
import {useLocation} from '@docusaurus/router';
import Link from '@docusaurus/Link';
import {translate} from '@docusaurus/Translate';
import HomeBreadcrumbItem from '@theme/DocBreadcrumbs/Items/Home';
import DocBreadcrumbsStructuredData from '@theme/DocBreadcrumbs/StructuredData';

import styles from './styles.module.css';

function BreadcrumbsItemLink({children, href, isLast}) {
  const className = 'breadcrumbs__link';
  if (isLast) {
    return <span className={className}>{children}</span>;
  }
  return href ? (
    <Link className={className} href={href}>
      <span>{children}</span>
    </Link>
  ) : (
    <span className={className}>{children}</span>
  );
}

function BreadcrumbsItem({children, active}) {
  return (
    <li
      className={clsx('breadcrumbs__item', {
        'breadcrumbs__item--active': active,
      })}>
      {children}
    </li>
  );
}

// Custom breadcrumb items for sections that need top-level labels
// Order matters - more specific paths should come first
const SECTION_BREADCRUMBS = [
  {
    pathPrefix: '/docs/visualizations',
    label: 'Visualizations',
    href: '/docs/visualizations/',
  },
  {
    pathPrefix: '/docs/charts',
    label: 'Visualizations',
    href: '/docs/visualizations/',
  },
  {
    pathPrefix: '/docs/authentication',
    label: 'Admin',
    href: '/docs/admin/',
  },
  {
    pathPrefix: '/docs/access-control',
    label: 'Admin',
    href: '/docs/admin/',
  },
  {
    pathPrefix: '/docs/admin',
    label: 'Admin',
    href: '/docs/admin/',
  },
  {
    pathPrefix: '/docs/billing-and-subscriptions',
    label: 'Admin',
    href: '/docs/admin/',
  },
  {
    pathPrefix: '/docs/customer-support',
    label: 'Admin',
    href: '/docs/admin/',
  },
  {
    pathPrefix: '/docs/security-compliance',
    label: 'Admin',
    href: '/docs/admin/',
  },
  {
    pathPrefix: '/docs/monitoring',
    label: 'Admin',
    href: '/docs/admin/',
  },
  {
    pathPrefix: '/docs/jobs',
    label: 'Admin',
    href: '/docs/admin/',
  },
  {
    pathPrefix: '/docs/performance',
    label: 'Admin',
    href: '/docs/admin/',
  },
  {
    pathPrefix: '/as-code',
    label: 'AMQL',
    href: '/as-code/amql/',
  },
  {
    pathPrefix: '/embedded',
    label: 'Embedding',
    href: '/embedded/',
  },
  {
    pathPrefix: '/api',
    label: 'API',
    href: '/api/',
  },
];

function getCustomBreadcrumb(pathname) {
  for (const section of SECTION_BREADCRUMBS) {
    if (pathname.startsWith(section.pathPrefix)) {
      return {
        label: section.label,
        href: section.href,
      };
    }
  }
  return null;
}

export default function DocBreadcrumbs() {
  const breadcrumbs = useSidebarBreadcrumbs();
  const homePageRoute = useHomePageRoute();
  const location = useLocation();

  if (!breadcrumbs) {
    return null;
  }

  // Check if we need to inject a custom section breadcrumb
  const customBreadcrumb = getCustomBreadcrumb(location.pathname);

  // Combine custom breadcrumb with sidebar breadcrumbs
  const allBreadcrumbs = customBreadcrumb
    ? [{type: 'link', ...customBreadcrumb}, ...breadcrumbs]
    : breadcrumbs;

  return (
    <>
      <DocBreadcrumbsStructuredData breadcrumbs={allBreadcrumbs} />
      <nav
        className={clsx(
          ThemeClassNames.docs.docBreadcrumbs,
          styles.breadcrumbsContainer,
        )}
        aria-label={translate({
          id: 'theme.docs.breadcrumbs.navAriaLabel',
          message: 'Breadcrumbs',
          description: 'The ARIA label for the breadcrumbs',
        })}>
        <ul className="breadcrumbs">
          {homePageRoute && <HomeBreadcrumbItem />}
          {allBreadcrumbs.map((item, idx) => {
            const isLast = idx === allBreadcrumbs.length - 1;
            const href =
              item.type === 'category' && item.linkUnlisted
                ? undefined
                : item.href;
            return (
              <BreadcrumbsItem key={idx} active={isLast}>
                <BreadcrumbsItemLink href={href} isLast={isLast}>
                  {item.label}
                </BreadcrumbsItemLink>
              </BreadcrumbsItem>
            );
          })}
        </ul>
      </nav>
    </>
  );
}
