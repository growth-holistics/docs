import React, {useCallback, useEffect, useRef, useState} from 'react';
import {createPortal} from 'react-dom';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import {useDateTimeFormat} from '@docusaurus/theme-common/internal';
import styles from './styles.module.css';

type RoadmapStatus = 'backlog' | 'upcoming' | 'released';

type RoadmapItem = {
  slug: string;
  title: string;
  description: string;
  date: string | null;
  permalink: string;
  status: RoadmapStatus;
  cover: {type: 'image' | 'video'; src: string} | null;
  tags: string[];
};

type RoadmapContent = {
  items: RoadmapItem[];
  generatedAt: string;
};

type Props = {
  content: RoadmapContent;
};

const COLUMNS: Array<{id: RoadmapStatus; label: string; badgeClass: string}> = [
  {id: 'backlog', label: 'Planned', badgeClass: styles.columnBadgeBacklog},
  {id: 'upcoming', label: 'Upcoming', badgeClass: styles.columnBadgeUpcoming},
  {id: 'released', label: 'Released', badgeClass: styles.columnBadgeReleased},
];

const RELEASED_LIMIT = 12;
const RELEASE_NOTES_PATH = '/release-notes';

function formatDate(
  date: string | null,
  formatter: Intl.DateTimeFormat,
): string | null {
  if (!date) return null;
  const parsed = new Date(`${date}T00:00:00Z`);
  if (Number.isNaN(parsed.getTime())) return null;
  return formatter.format(parsed);
}

function compareByDate(a: RoadmapItem, b: RoadmapItem, ascending: boolean) {
  // Dateless items always sort last, regardless of direction — a TBD
  // "upcoming" item should sit below dated ones, not above them.
  if (a.date === b.date) return 0;
  if (!a.date) return 1;
  if (!b.date) return -1;
  const at = new Date(`${a.date}T00:00:00Z`).getTime();
  const bt = new Date(`${b.date}T00:00:00Z`).getTime();
  return ascending ? at - bt : bt - at;
}

function PlayIcon({size = 14}: {size?: number}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true">
      <path d="M8 5v14l11-7z" />
    </svg>
  );
}

function CardCover({item}: {item: RoadmapItem}) {
  if (!item.cover) {
    return null;
  }

  if (item.cover.type === 'video') {
    // Covers are extracted from <VideoPlayer> tags which render MP4 files, so
    // the Media Fragment #t=0.1 trick reliably picks the first frame as a
    // poster. Skip it if the src already has a fragment to avoid producing an
    // invalid URL like "video.mp4#foo#t=0.1".
    const videoSrc = item.cover.src.includes('#')
      ? item.cover.src
      : `${item.cover.src}#t=0.1`;
    return (
      <div className={styles.cover}>
        <video
          className={styles.coverMedia}
          src={videoSrc}
          preload="metadata"
          muted
          playsInline
          disablePictureInPicture
        />
        <div className={styles.videoBadge} aria-hidden="true">
          <PlayIcon size={14} />
        </div>
      </div>
    );
  }

  return (
    <div className={styles.cover}>
      <img
        className={styles.coverMedia}
        src={item.cover.src}
        alt=""
        loading="lazy"
      />
    </div>
  );
}

function RoadmapCard({
  item,
  onOpen,
}: {
  item: RoadmapItem;
  onOpen: (item: RoadmapItem, trigger: HTMLElement) => void;
}) {
  const dateFormatter = useDateTimeFormat({
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    timeZone: 'UTC',
  });
  const showDate = item.status !== 'backlog' && item.status !== 'upcoming';
  const formatted = showDate ? formatDate(item.date, dateFormatter) : null;
  const handleClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    // Let modifier-clicks (cmd/ctrl/shift/middle) behave as normal links so
    // users can still open the full page in a new tab.
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return;
    }
    event.preventDefault();
    onOpen(item, event.currentTarget);
  };
  return (
    <Link to={item.permalink} className={styles.card} onClick={handleClick}>
      <CardCover item={item} />
      <div className={styles.cardBody}>
        <h3 className={styles.cardTitle}>{item.title}</h3>
        {item.description ? (
          <p className={styles.cardDescription}>{item.description}</p>
        ) : null}
        {formatted ? <div className={styles.cardMeta}>{formatted}</div> : null}
      </div>
    </Link>
  );
}

function CloseIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z" />
    </svg>
  );
}

function RoadmapModal({
  item,
  onClose,
}: {
  item: RoadmapItem;
  onClose: () => void;
}) {
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const modalContentRef = useRef<HTMLDivElement | null>(null);
  const fallbackTimerRef = useRef<number | null>(null);
  const [expandedVideoSrc, setExpandedVideoSrc] = useState<string | null>(null);
  const expandedVideoSrcRef = useRef<string | null>(null);
  const titleId = `roadmap-modal-title-${item.slug}`;
  const [fallback, setFallback] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [contentHeight, setContentHeight] = useState<number | null>(null);

  // Keep a ref in sync so the Escape handler always sees the latest value.
  useEffect(() => {
    expandedVideoSrcRef.current = expandedVideoSrc;
  }, [expandedVideoSrc]);

  const clearFallbackTimer = useCallback(() => {
    if (fallbackTimerRef.current !== null) {
      window.clearTimeout(fallbackTimerRef.current);
      fallbackTimerRef.current = null;
    }
  }, []);

  useEffect(() => {
    closeButtonRef.current?.focus();
  }, []);

  useEffect(() => {
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        if (expandedVideoSrcRef.current !== null) {
          setExpandedVideoSrc(null);
        } else {
          onClose();
        }
      }
    };
    document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, [onClose]);

  useEffect(() => {
    // Tab normally; if focus escapes the modal container (e.g. the user tabs
    // out past the iframe to underlying page chrome), pull it back to the
    // close button. Focus *inside* the iframe still reports the iframe element
    // as the focused node from the parent document, which is inside the modal.
    const handleFocusIn = (event: FocusEvent) => {
      const content = modalContentRef.current;
      if (!content) return;
      const target = event.target as Node | null;
      if (target && !content.contains(target)) {
        closeButtonRef.current?.focus();
      }
    };
    document.addEventListener('focusin', handleFocusIn);
    return () => document.removeEventListener('focusin', handleFocusIn);
  }, []);

  useEffect(() => {
    // The iframe is its own document, so Esc pressed while focus is inside it
    // never reaches this window. embed.js forwards Esc as a postMessage.
    const handleMessage = (event: MessageEvent) => {
      if (event.origin !== window.location.origin) return;
      const data = event.data as {type?: string; height?: number; src?: string} | null;
      if (data?.type === 'roadmap-modal-close') {
        onClose();
      } else if (
        data?.type === 'roadmap-modal-height' &&
        typeof data.height === 'number'
      ) {
        setContentHeight(data.height);
      } else if (data?.type === 'video-expand' && typeof data.src === 'string') {
        setExpandedVideoSrc(data.src);
      }
    };
    window.addEventListener('message', handleMessage);
    return () => window.removeEventListener('message', handleMessage);
  }, [onClose]);

  useEffect(() => {
    setFallback(false);
    setLoaded(false);
    setContentHeight(null);
    fallbackTimerRef.current = window.setTimeout(() => {
      setFallback(true);
      fallbackTimerRef.current = null;
    }, 6000);
    return clearFallbackTimer;
  }, [item.permalink, clearFallbackTimer]);

  const handleOverlayClick = (event: React.MouseEvent<HTMLDivElement>) => {
    if (event.target === event.currentTarget) {
      onClose();
    }
  };

  return (
    <>
      {createPortal(
        <div
          className={styles.modalOverlay}
          onClick={handleOverlayClick}
          role="dialog"
          aria-modal="true"
          aria-labelledby={titleId}>
          <div
            className={styles.modalContent}
            ref={modalContentRef}
            style={
              contentHeight !== null ? {height: `${contentHeight}px`} : undefined
            }>
            <h2 id={titleId} className="sr-only" style={{position: 'absolute', left: '-9999px'}}>
              {item.title}
            </h2>
            <button
              ref={closeButtonRef}
              type="button"
              className={styles.modalClose}
              onClick={onClose}
              aria-label="Close (Esc)"
              title="Close (Esc)">
              <CloseIcon />
            </button>
            <iframe
              key={item.permalink}
              className={styles.modalIframe}
              src={`${item.permalink}?modal=1`}
              title={item.title}
              onLoad={(event) => {
                clearFallbackTimer();
                setFallback(false);
                setLoaded(true);
                // Ask the iframe for a post-layout height measurement; the
                // initial in-module measurement can fire before fonts/images
                // settle, so the first open would otherwise stay at the default
                // 88vh until the next ResizeObserver tick.
                const iframe = event.currentTarget;
                try {
                  iframe.contentWindow?.postMessage(
                    {type: 'roadmap-modal-measure'},
                    window.location.origin,
                  );
                } catch {
                  // Cross-origin iframes can't be reached — same-origin only.
                }
              }}
              onError={() => {
                clearFallbackTimer();
                setFallback(true);
              }}
            />
            <div
              className={styles.loadingOverlay}
              data-hidden={loaded ? 'true' : 'false'}
              aria-hidden="true">
              <div className={styles.spinner} />
            </div>
            {fallback ? (
              <div className={styles.modalFallback}>
                Taking a while?
                <Link to={item.permalink}>Open this release note in a new tab</Link>
              </div>
            ) : null}
          </div>
        </div>,
        document.body,
      )}
      {expandedVideoSrc &&
        createPortal(
          <div
            className={styles.videoExpandOverlay}
            onClick={() => setExpandedVideoSrc(null)}>
            <div
              className={styles.videoExpandContent}
              onClick={(e) => e.stopPropagation()}>
              <button
                type="button"
                className={styles.videoExpandClose}
                onClick={() => setExpandedVideoSrc(null)}
                aria-label="Close video (Esc)"
                title="Close video (Esc)">
                <CloseIcon /> Close
              </button>
              <video controls autoPlay className={styles.videoExpandPlayer}>
                <source src={expandedVideoSrc} type="video/mp4" />
              </video>
            </div>
          </div>,
          document.body,
        )}
    </>
  );
}

function Column({
  id,
  label,
  badgeClass,
  items,
  totalCount,
  showMoreHref,
  wide,
  onOpenItem,
}: {
  id: RoadmapStatus;
  label: string;
  badgeClass: string;
  items: RoadmapItem[];
  totalCount: number;
  showMoreHref?: string;
  // Doubles the column width and lays cards out in a 2-column masonry flow
  // instead of the default single-column stack.
  wide?: boolean;
  onOpenItem: (item: RoadmapItem, trigger: HTMLElement) => void;
}) {
  const headingId = `roadmap-column-${id}`;
  const hasMore = showMoreHref && totalCount > items.length;
  const columnClassName = wide
    ? `${styles.column} ${styles.columnWide}`
    : styles.column;
  const cardsClassName = wide
    ? `${styles.cards} ${styles.cardsGrid}`
    : styles.cards;
  return (
    <section className={columnClassName} aria-labelledby={headingId}>
      <div className={styles.columnHeader} id={headingId}>
        <span className={`${styles.columnBadge} ${badgeClass}`}>{label}</span>
        <span className={styles.columnCount}>{totalCount}</span>
      </div>
      <div className={cardsClassName}>
        {items.length === 0 ? (
          <div className={styles.empty}>No entries</div>
        ) : (
          items.map((item) => (
            <RoadmapCard
              key={item.permalink}
              item={item}
              onOpen={onOpenItem}
            />
          ))
        )}
        {hasMore ? (
          <Link to={showMoreHref} className={styles.showMore}>
            Show more ({totalCount - items.length})
          </Link>
        ) : null}
      </div>
    </section>
  );
}

export default function RoadmapPage({content}: Props): JSX.Element {
  const items = content?.items ?? [];
  const {
    i18n: {currentLocale},
  } = useDocusaurusContext();

  const grouped: Record<RoadmapStatus, RoadmapItem[]> = {
    backlog: [],
    upcoming: [],
    released: [],
  };
  for (const item of items) {
    grouped[item.status].push(item);
  }
  grouped.backlog.sort((a, b) => a.title.localeCompare(b.title, currentLocale));
  grouped.upcoming.sort((a, b) => compareByDate(a, b, true));
  grouped.released.sort((a, b) => compareByDate(a, b, false));

  const [activeItem, setActiveItem] = useState<RoadmapItem | null>(null);
  const activeItemRef = useRef<RoadmapItem | null>(null);
  const returnFocusRef = useRef<HTMLElement | null>(null);
  const basePathRef = useRef<string | null>(null);
  const closingFromPopstateRef = useRef(false);

  useEffect(() => {
    activeItemRef.current = activeItem;
  }, [activeItem]);

  const openItem = useCallback(
    (item: RoadmapItem, trigger: HTMLElement) => {
      if (typeof window === 'undefined') return;
      returnFocusRef.current = trigger;
      const current = activeItemRef.current;
      // Change the URL to the release note's permalink so copy/share lands on
      // the real page. The roadmap modal itself isn't deep-linkable — reloading
      // the shared URL falls back to the full release-note page, which is the
      // intended behavior.
      if (current === null) {
        basePathRef.current = `${window.location.pathname}${window.location.search}${window.location.hash}`;
        window.history.pushState(null, '', item.permalink);
      } else if (current.permalink !== item.permalink) {
        window.history.replaceState(null, '', item.permalink);
      }
      setActiveItem(item);
    },
    [],
  );

  const closeModal = useCallback(() => {
    if (activeItemRef.current === null) return;
    if (closingFromPopstateRef.current) {
      closingFromPopstateRef.current = false;
    } else if (typeof window !== 'undefined' && basePathRef.current !== null) {
      window.history.back();
    }
    setActiveItem(null);
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;
    const handlePopState = () => {
      if (activeItemRef.current) {
        closingFromPopstateRef.current = true;
        setActiveItem(null);
      }
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    if (typeof document === 'undefined') return undefined;
    if (!activeItem) return undefined;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [activeItem]);

  useEffect(() => {
    if (activeItem) return;
    const toFocus = returnFocusRef.current;
    if (toFocus && typeof toFocus.focus === 'function') {
      toFocus.focus();
    }
    returnFocusRef.current = null;
  }, [activeItem]);

  return (
    <Layout
      title="Product Roadmap"
      description="See what just shipped and what's shipping next at Holistics.">
      <div className={styles.page}>
        <header className={styles.header}>
          <h1 className={styles.title}>Product Roadmap</h1>
          <p className={styles.subtitle}>
            What just got shipped, and what's shipping next.
          </p>
          <div className={styles.ctas}>
            <Link
              to="https://community.holistics.io/c/feature-suggestions/13"
              className={styles.ctaLink}>
              Not seeing a feature you want? Request it
              <span aria-hidden="true"> →</span>
            </Link>
            <Link
              to="https://form.jotform.com/230372117102440"
              className={styles.ctaLink}>
              Want product updates? Join our newsletter
              <span aria-hidden="true"> →</span>
            </Link>
          </div>
        </header>
      </div>
      <div className={styles.board}>
        {COLUMNS.map((col) => {
          const all = grouped[col.id];
          const visible =
            col.id === 'released' ? all.slice(0, RELEASED_LIMIT) : all;
          return (
            <Column
              key={col.id}
              id={col.id}
              label={col.label}
              badgeClass={col.badgeClass}
              items={visible}
              totalCount={all.length}
              showMoreHref={col.id === 'released' ? RELEASE_NOTES_PATH : undefined}
              wide={col.id === 'upcoming'}
              onOpenItem={openItem}
            />
          );
        })}
      </div>
      {activeItem ? (
        <RoadmapModal item={activeItem} onClose={closeModal} />
      ) : null}
    </Layout>
  );
}
