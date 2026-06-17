import React, {useEffect, useRef} from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import styles from './styles.module.css';

// Landing-style layout primitives, registered globally in MDXComponents so any
// .md/.mdx page can reach for them without an import. Visual language follows the
// BI Users Handbook; colors come from theme tokens so light/dark both adapt.

// Small inline clock for the estimated-time chip. currentColor so it follows
// the surrounding text color in both themes.
function ClockIcon() {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <circle cx="8" cy="8" r="6.25" stroke="currentColor" strokeWidth="1.5" />
      <path d="M8 4.75V8l2.25 1.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

// Renders an icon prop that may be a CDN image URL (string) or arbitrary JSX/SVG.
function CardIcon({icon}) {
  if (!icon) {
    return null;
  }
  return (
    <span className={styles.cardIcon}>
      {typeof icon === 'string' ? <img src={icon} alt="" aria-hidden="true" /> : icon}
    </span>
  );
}

// Renders an optional card thumbnail from a `media` object that mirrors the
// shape used by the BI Users Handbook data: {type: 'video' | 'youtube' | 'image', src}.
// Videos lazy-load and autoplay (muted, looping) only while on screen; YouTube
// shows its poster frame; images render as-is. Trimmed down from the handbook's
// teaser: thumbnail only, no expand/lightbox.
function CardMedia({media, title, mediaRatio}) {
  const ref = useRef(null);
  const isVideo = media && media.type === 'video';
  // Depend on the primitive src, not the `media` object: callers pass `media`
  // as an inline literal, so a new reference every render would otherwise tear
  // down and recreate the observer each time.
  const mediaSrc = media?.src;

  useEffect(() => {
    if (!isVideo) return undefined;
    const v = ref.current;
    if (!v) return undefined;
    if (!('IntersectionObserver' in window)) {
      // No observer: load eagerly so the video still plays.
      if (mediaSrc && v.getAttribute('src') !== mediaSrc) v.setAttribute('src', mediaSrc);
      return undefined;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          const el = e.target;
          if (e.isIntersecting) {
            if (mediaSrc && el.getAttribute('src') !== mediaSrc) el.setAttribute('src', mediaSrc);
            const p = el.play();
            if (p && p.catch) p.catch(() => {});
          } else if (!el.paused) {
            el.pause();
          }
        });
      },
      {rootMargin: '200px 0px', threshold: 0.1},
    );
    io.observe(v);
    return () => io.disconnect();
  }, [isVideo, mediaSrc]);

  if (!media || !media.src) {
    return null;
  }

  let inner;
  if (isVideo) {
    inner = (
      <video className={styles.cardMediaEl} muted loop playsInline preload="none" ref={ref} />
    );
  } else if (media.type === 'youtube') {
    const ytId = String(media.src).split('?')[0].split('/').pop();
    inner = (
      <img
        className={styles.cardMediaEl}
        src={`https://img.youtube.com/vi/${ytId}/hqdefault.jpg`}
        alt={title ? `${title} preview` : ''}
        loading="lazy"
        data-no-zoom=""
      />
    );
  } else {
    inner = (
      <img
        className={clsx(styles.cardMediaEl, styles.cardMediaContain)}
        src={media.src}
        alt={title ? `${title} preview` : ''}
        loading="lazy"
        data-no-zoom=""
      />
    );
  }

  return (
    <div
      className={styles.cardMedia}
      style={mediaRatio ? {aspectRatio: mediaRatio} : undefined}>
      {inner}
    </div>
  );
}

export function Hero({title, subtitle, image, imageAlt, children}) {
  return (
    <header className={clsx(styles.scope, styles.hero)}>
      <div className={styles.heroText}>
        {title && <h1 className={styles.heroTitle}>{title}</h1>}
        {subtitle && <p className={styles.heroSubtitle}>{subtitle}</p>}
        {children && <div className={styles.heroActions}>{children}</div>}
      </div>
      {image && (
        <div className={styles.heroMedia}>
          <img src={image} alt={imageAlt || ''} loading="lazy" />
        </div>
      )}
    </header>
  );
}

export function CardGrid({cols = 2, children}) {
  return (
    <div
      className={clsx(styles.scope, styles.grid, cols === 3 ? styles.cols3 : styles.cols2)}>
      {children}
    </div>
  );
}

export function Card({title, href, icon, badge, cta, time, steps, media, mediaRatio, children}) {
  const hasSteps = Array.isArray(steps) && steps.length > 0;

  // Navigational content. When the card both links out and lists steps, this part
  // is the only thing wrapped in the <Link>; the steps disclosure stays a sibling.
  const main = (
    <>
      {(icon || title) && (
        <div className={styles.cardHead}>
          <CardIcon icon={icon} />
          {title && <h3 className={styles.cardTitle} style={{ marginTop: 0, marginBottom: 0 }}>{title}</h3>}
        </div>
      )}
      {(badge || time) && (
        <div className={styles.cardMeta}>
          {badge && <span className={styles.cardBadge}>{badge}</span>}
          {time && (
            <span className={styles.cardTime}>
              <ClockIcon />
              {time}
            </span>
          )}
        </div>
      )}
      {children && <div className={styles.cardBody}>{children}</div>}
      <CardMedia media={media} title={title} mediaRatio={mediaRatio} />
      {href && cta && <span className={styles.cardArrow}>{cta} →</span>}
    </>
  );

  // A <details>/<summary> is interactive, so it can't live inside an <a>. Keep the
  // quick steps outside the link as a sibling, letting readers skim the gist without
  // leaving for the full guide.
  const stepsEl = hasSteps ? (
    <details className={styles.cardSteps}>
      <summary>Show steps</summary>
      <ol>
        {steps.map((step, i) => (
          <li key={i}>{step}</li>
        ))}
      </ol>
    </details>
  ) : null;

  if (href) {
    return (
      <div className={clsx(styles.scope, styles.card, styles.cardLinked)}>
        <Link to={href} className={styles.cardLink}>
          {main}
        </Link>
        {stepsEl}
      </div>
    );
  }
  return (
    <div className={clsx(styles.scope, styles.card)}>
      {main}
      {stepsEl}
    </div>
  );
}

// A tangential "side flow" note that floats to the right while the prose after it
// wraps up its left side (Stripe-style aside). For related actions or by-the-way
// pointers that shouldn't interrupt the main reading flow. NOT an admonition: it
// carries no severity. Author it immediately BEFORE the paragraph it should sit
// beside, since a float only wraps the content that follows it in source order.
export function Aside({title, children}) {
  return (
    <aside className={clsx(styles.scope, styles.aside)}>
      {title && <p className={styles.asideTitle}>{title}</p>}
      <div className={styles.asideBody}>{children}</div>
    </aside>
  );
}

export function Columns({reverse = false, align, children}) {
  const count = React.Children.count(children) || 1;
  return (
    <div
      className={clsx(styles.scope, styles.columns, reverse && styles.columnsReverse)}
      style={{
        gridTemplateColumns: `repeat(${count}, minmax(0, 1fr))`,
        ...(align ? {alignItems: align} : null),
      }}>
      {children}
    </div>
  );
}
