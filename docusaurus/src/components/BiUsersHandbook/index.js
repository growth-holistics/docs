import React, {useEffect, useRef, useState, useCallback} from 'react';
import clsx from 'clsx';
import {hero as heroData, sections as sectionsData} from './data';
import styles from './styles.module.css';

// Small inline icon set (replaces FontAwesome, which the docs site doesn't ship).
const Icon = {
  link: (p) => (
    <svg viewBox="0 0 16 16" width="14" height="14" fill="none" aria-hidden="true" {...p}>
      <path d="M6.5 9.5a2.5 2.5 0 0 0 3.54 0l2-2a2.5 2.5 0 1 0-3.54-3.54l-1 1M9.5 6.5a2.5 2.5 0 0 0-3.54 0l-2 2a2.5 2.5 0 1 0 3.54 3.54l1-1" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  clock: (p) => (
    <svg viewBox="0 0 16 16" width="13" height="13" fill="none" aria-hidden="true" {...p}>
      <circle cx="8" cy="8" r="6.25" stroke="currentColor" strokeWidth="1.3"/>
      <path d="M8 4.75V8l2.25 1.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  chevron: (p) => (
    <svg viewBox="0 0 16 16" width="14" height="14" fill="none" aria-hidden="true" {...p}>
      <path d="M4 6l4 4 4-4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  info: (p) => (
    <svg viewBox="0 0 16 16" width="14" height="14" fill="none" aria-hidden="true" {...p}>
      <circle cx="8" cy="8" r="6.25" stroke="currentColor" strokeWidth="1.3"/>
      <path d="M8 7.25v4M8 4.75v.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
    </svg>
  ),
  expand: (p) => (
    <svg viewBox="0 0 16 16" width="14" height="14" fill="none" aria-hidden="true" {...p}>
      <path d="M6 2.5H2.5V6M10 2.5h3.5V6M6 13.5H2.5V10M10 13.5h3.5V10" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  external: (p) => (
    <svg viewBox="0 0 16 16" width="13" height="13" fill="none" aria-hidden="true" {...p}>
      <path d="M6.5 3.5H3.5v9h9v-3M9.5 3.5h3v3M12.5 3.5l-5 5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  up: (p) => (
    <svg viewBox="0 0 16 16" width="13" height="13" fill="none" aria-hidden="true" {...p}>
      <path d="M8 12.5v-9M4.5 7L8 3.5 11.5 7" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  close: (p) => (
    <svg viewBox="0 0 16 16" width="16" height="16" fill="none" aria-hidden="true" {...p}>
      <path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
    </svg>
  ),
};

// Copy a canonical link to a card/section, with a transient "Copied" confirmation.
function CopyLink({slug, label, className}) {
  const [copied, setCopied] = useState(false);
  const onClick = useCallback(() => {
    const url = `${location.origin}${location.pathname}#${slug}`;
    if (history.replaceState) history.replaceState(null, '', `#${slug}`);
    const done = () => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(url).then(done).catch(done);
    } else {
      done();
    }
  }, [slug]);
  return (
    <button
      type="button"
      className={clsx(className, copied && styles.isCopied)}
      onClick={onClick}
      aria-label={`Copy link to "${label}"`}
      title="Copy link"
    >
      <Icon.link />
    </button>
  );
}

// Teaser preview: videos lazy-load + autoplay only while on screen (and not in list view).
function Teaser({media, title, view, onExpand}) {
  const ref = useRef(null);

  useEffect(() => {
    if (!media || media.type !== 'video') return undefined;
    const v = ref.current;
    if (!v || view === 'list' || !('IntersectionObserver' in window)) {
      // No observer (or hidden in list view): load eagerly so a card view still plays.
      if (v && view !== 'list' && media.src && !v.getAttribute('src')) v.setAttribute('src', media.src);
      return undefined;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          const el = e.target;
          if (e.isIntersecting) {
            if (!el.getAttribute('src') && media.src) el.setAttribute('src', media.src);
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
  }, [media, view]);

  let inner;
  if (media && media.type === 'video') {
    inner = (
      <video className={styles.mediaEl} muted loop playsInline preload="none" ref={ref} />
    );
  } else if (media && media.type === 'youtube') {
    const ytId = String(media.src).split('?')[0].split('/').pop();
    inner = (
      <img
        className={styles.mediaEl}
        src={`https://img.youtube.com/vi/${ytId}/hqdefault.jpg`}
        alt={`${title} preview`}
        loading="lazy"
      />
    );
  } else if (media && media.type === 'image') {
    inner = (
      <img className={clsx(styles.mediaEl, styles.mediaContain)} src={media.src} alt={`${title} preview`} loading="lazy" />
    );
  } else {
    inner = (
      <div className={styles.mediaPlaceholder}>
        <span>{(media && media.caption) || 'Walkthrough coming soon'}</span>
      </div>
    );
  }

  return (
    <div className={styles.media}>
      {inner}
      {media && (media.type === 'video' || media.type === 'youtube') && (
        <button
          type="button"
          className={styles.expand}
          onClick={() => onExpand(media.type, media.src, title)}
          aria-label={`Watch "${title}" larger`}
          title="Watch larger"
        >
          <Icon.expand />
        </button>
      )}
    </div>
  );
}

// The walkthrough video shown inside an opened "Show the steps" disclosure.
function Walkthrough({media, title, open}) {
  // Only mount the heavy embed once the disclosure has been opened.
  const [activated, setActivated] = useState(false);
  useEffect(() => {
    if (open) setActivated(true);
  }, [open]);
  if (!activated || !media) return null;
  if (media.type === 'video') {
    return (
      <div className={styles.watch}>
        <video className={styles.mediaEl} controls muted playsInline preload="none" src={media.src} />
      </div>
    );
  }
  if (media.type === 'youtube') {
    return (
      <div className={styles.watch}>
        <iframe
          className={styles.mediaEl}
          src={media.src}
          title={title}
          frameBorder="0"
          allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
          loading="lazy"
        />
      </div>
    );
  }
  return null;
}

function Card({page, view, onExpand}) {
  const [open, setOpen] = useState(false);
  return (
    <div id={page.slug} className={clsx(styles.card, 'bih-card')}>
      <CopyLink slug={page.slug} label={page.title} className={styles.permalink} />
      <div className={styles.body}>
        <div className={styles.cardHead}>
          <h3 className={styles.cardTitle}>{page.title}</h3>
          <p className={styles.outcome} dangerouslySetInnerHTML={{__html: page.outcome}} />
        </div>

        <Teaser media={page.media} title={page.title} view={view} onExpand={onExpand} />

        <div className={styles.meta}>
          <span className={styles.metaItem}>
            <Icon.clock />
            {page.time}
          </span>
          <span aria-hidden="true">·</span>
          <span>{page.audience}</span>
        </div>

        <details className={styles.steps} onToggle={(e) => setOpen(e.currentTarget.open)}>
          <summary className={styles.summary}>
            <span>Show the steps</span>
            <Icon.chevron className={styles.chevron} />
          </summary>
          <ol className={styles.stepList}>
            {page.steps.map((step, i) => (
              <li key={i}>{step}</li>
            ))}
          </ol>
          {page.note && (
            <p className={styles.note}>
              <Icon.info className={styles.noteIcon} />
              <span dangerouslySetInnerHTML={{__html: page.note}} />
            </p>
          )}
          <Walkthrough media={page.media} title={page.title} open={open} />
        </details>

        {page.docUrl && (
          <a className={styles.guideLink} href={page.docUrl} target="_blank" rel="noopener noreferrer">
            Full guide <Icon.external />
          </a>
        )}
      </div>
    </div>
  );
}

function Section({section, view, onExpand}) {
  return (
    <section id={section.slug} className={styles.section}>
      <div className={styles.sectionHead}>
        <h2 className={styles.sectionTitle}>
          <span>{section.title}</span>
          <CopyLink slug={section.slug} label={section.title} className={styles.anchor} />
        </h2>
        <p className={styles.blurb}>{section.blurb}</p>
      </div>
      <div className={styles.grid}>
        {section.pages.map((page) => (
          <Card key={page.slug} page={page} view={view} onExpand={onExpand} />
        ))}
      </div>
      <div className={styles.backTopWrap}>
        <a className={styles.backTop} href="#bih-top">
          <Icon.up /> Back to top
        </a>
      </div>
    </section>
  );
}

function Lightbox({state, onClose}) {
  const closeRef = useRef(null);
  useEffect(() => {
    if (!state) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    if (closeRef.current) closeRef.current.focus();
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [state, onClose]);

  if (!state) return null;
  return (
    <div className={styles.lightbox}>
      <div className={styles.lightboxBackdrop} onClick={onClose} />
      <div className={styles.lightboxDialog} role="dialog" aria-modal="true" aria-label="Video player">
        <button type="button" className={styles.lightboxClose} onClick={onClose} aria-label="Close video" ref={closeRef}>
          <Icon.close />
        </button>
        <div className={styles.lightboxFrame}>
          {state.type === 'youtube' ? (
            <iframe
              src={`${state.src}${state.src.indexOf('?') >= 0 ? '&' : '?'}autoplay=1`}
              title={state.title || 'Walkthrough'}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            />
          ) : (
            <video src={state.src} controls autoPlay playsInline />
          )}
        </div>
      </div>
    </div>
  );
}

export default function BiUsersHandbook() {
  const [view, setView] = useState('card');
  const [lightbox, setLightbox] = useState(null);

  // Restore the saved card/list preference once mounted.
  useEffect(() => {
    try {
      const saved = localStorage.getItem('bih-view');
      if (saved === 'card' || saved === 'list') setView(saved);
    } catch (e) {}
  }, []);

  const changeView = useCallback((v) => {
    setView(v);
    try {
      localStorage.setItem('bih-view', v);
    } catch (e) {}
  }, []);

  const onExpand = useCallback((type, src, title) => setLightbox({type, src, title}), []);
  const closeLightbox = useCallback(() => setLightbox(null), []);

  // Highlight a card when arriving via a shared hash link.
  useEffect(() => {
    const apply = () => {
      const id = location.hash ? decodeURIComponent(location.hash.slice(1)) : '';
      if (!id) return;
      const el = document.getElementById(id);
      if (el && el.classList.contains('bih-card')) {
        el.classList.add(styles.linked);
        if ('IntersectionObserver' in window) {
          let seen = false;
          const io = new IntersectionObserver((entries) => {
            entries.forEach((e) => {
              if (e.isIntersecting) seen = true;
              else if (seen) {
                el.classList.remove(styles.linked);
                io.disconnect();
              }
            });
          });
          io.observe(el);
        }
      }
    };
    apply();
    window.addEventListener('hashchange', apply);
    return () => window.removeEventListener('hashchange', apply);
  }, []);

  const Toggle = (
    <div className={styles.toggle} role="group" aria-label="View">
      <button
        type="button"
        className={clsx(styles.toggleBtn, view === 'card' && styles.toggleActive)}
        onClick={() => changeView('card')}
      >
        Cards
      </button>
      <button
        type="button"
        className={clsx(styles.toggleBtn, view === 'list' && styles.toggleActive)}
        onClick={() => changeView('list')}
      >
        List
      </button>
    </div>
  );

  return (
    <div id="bih-top" className={styles.root} data-view={view}>
      <p className={styles.lead}>{heroData.subtitle}</p>

      <div className={styles.toolbar}>{Toggle}</div>

      <div className={styles.sections}>
        {sectionsData.map((section) => (
          <Section key={section.slug} section={section} view={view} onExpand={onExpand} />
        ))}
      </div>

      <Lightbox state={lightbox} onClose={closeLightbox} />
    </div>
  );
}
