/**
 * Registered via the roadmap plugin's getClientModules().
 *
 * Docusaurus merges all plugin client modules into one bundle that runs on every
 * page — so this hook applies to release-note routes too, which is what we want.
 * When a page loads with ?modal=1 inside an iframe (the roadmap modal), we add
 * `modal-embed` to <body> so global CSS can hide navbar/footer/TOC/etc.
 *
 * If a user lands on a URL with ?modal=1 in the top window (not iframed), we
 * strip the query via replaceState so they see the normal full page instead of
 * an orphaned chrome-less view.
 */

function isEmbedParam(search) {
  if (!search) return false;
  return new URLSearchParams(search).get('modal') === '1';
}

function isInIframe() {
  try {
    return window.self !== window.top;
  } catch {
    return true;
  }
}

function stripModalParam() {
  const url = new URL(window.location.href);
  url.searchParams.delete('modal');
  const next = `${url.pathname}${url.search}${url.hash}`;
  window.history.replaceState(window.history.state, '', next);
}

function sync(location) {
  if (typeof document === 'undefined') return;
  const search = location?.search ?? window.location.search;
  const embed = isEmbedParam(search);

  if (embed && !isInIframe()) {
    stripModalParam();
    document.body.classList.remove('modal-embed');
    stopHeightReporting();
    return;
  }

  document.body.classList.toggle('modal-embed', embed);
  if (embed) {
    startHeightReporting();
  } else {
    stopHeightReporting();
  }
}

function postCloseToParent() {
  if (!isInIframe()) return;
  try {
    window.parent.postMessage(
      {type: 'roadmap-modal-close'},
      window.location.origin,
    );
  } catch {
    // Cross-origin frames will throw; we intentionally only target same-origin.
  }
}

function postHeightToParent(height) {
  if (!isInIframe()) return;
  try {
    window.parent.postMessage(
      {type: 'roadmap-modal-height', height},
      window.location.origin,
    );
  } catch {
    // Cross-origin frames will throw; we intentionally only target same-origin.
  }
}

let resizeObserver = null;

function measureContentHeight() {
  // Docusaurus' main container has a viewport-tall min-height — even with
  // chrome hidden, body.scrollHeight reports that floor and not the actual
  // article size. Prefer the article's own bottom relative to the document so
  // the modal can shrink to fit short release notes.
  const article = document.querySelector('article');
  if (article) {
    const rect = article.getBoundingClientRect();
    const scrollY = window.scrollY || document.documentElement.scrollTop || 0;
    // Add a little breathing room so the bottom border/padding isn't flush
    // against the modal edge.
    return Math.ceil(rect.bottom + scrollY + 24);
  }
  return Math.ceil(
    Math.max(
      document.documentElement.scrollHeight,
      document.body.scrollHeight,
    ),
  );
}

function startHeightReporting() {
  if (resizeObserver || typeof ResizeObserver === 'undefined') {
    if (document.body.classList.contains('modal-embed')) {
      postHeightToParent(measureContentHeight());
    }
    return;
  }
  resizeObserver = new ResizeObserver(() => {
    if (!document.body.classList.contains('modal-embed')) return;
    postHeightToParent(measureContentHeight());
  });
  // Watch both the article (so layout changes inside it bubble up) and the
  // documentElement (covers font loading, image decode, etc. that reflow
  // ancestors).
  const article = document.querySelector('article');
  if (article) resizeObserver.observe(article);
  resizeObserver.observe(document.documentElement);
  postHeightToParent(measureContentHeight());
}

function stopHeightReporting() {
  if (resizeObserver) {
    resizeObserver.disconnect();
    resizeObserver = null;
  }
}

function handleEmbedKeydown(event) {
  if (event.key !== 'Escape') return;
  if (!document.body.classList.contains('modal-embed')) return;
  postCloseToParent();
}

function handleParentMessage(event) {
  if (event.origin !== window.location.origin) return;
  const data = event.data;
  if (!data || typeof data !== 'object') return;
  // The parent asks the iframe to remeasure on its own load event so the first
  // open reflects post-layout content height (the initial measurement during
  // module load can fire before fonts/images settle).
  if (data.type === 'roadmap-modal-measure') {
    if (document.body.classList.contains('modal-embed')) {
      postHeightToParent(measureContentHeight());
    }
  }
}

// Break links out of the iframe so they navigate the top window instead of
// loading inside the modal. Runs in the capture phase so it pre-empts React
// Router's click handler (which would otherwise do a client-side nav inside
// the iframe).
function handleEmbedClick(event) {
  if (!document.body.classList.contains('modal-embed')) return;
  if (event.defaultPrevented) return;
  if (event.button !== 0) return;
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

  const anchor = event.target?.closest?.('a[href]');
  if (!anchor) return;

  const explicitTarget = anchor.getAttribute('target');
  if (explicitTarget && explicitTarget !== '_self') return;

  const href = anchor.getAttribute('href');
  if (!href || href.startsWith('#')) return;
  if (/^(mailto:|tel:|javascript:)/i.test(href)) return;

  let url;
  try {
    url = new URL(anchor.href, window.location.href);
  } catch {
    return;
  }

  event.preventDefault();
  event.stopPropagation();
  try {
    window.top.location.href = url.href;
  } catch {
    window.location.href = url.href;
  }
}

if (typeof window !== 'undefined') {
  sync(window.location);
  document.addEventListener('keydown', handleEmbedKeydown);
  document.addEventListener('click', handleEmbedClick, true);
  window.addEventListener('message', handleParentMessage);
  // Once the iframe document has fully loaded (images/fonts settled), send a
  // post-layout measurement — covers cases where the initial in-module
  // measurement fired before layout was final.
  if (document.readyState === 'complete') {
    if (document.body.classList.contains('modal-embed')) {
      postHeightToParent(measureContentHeight());
    }
  } else {
    window.addEventListener(
      'load',
      () => {
        if (document.body.classList.contains('modal-embed')) {
          postHeightToParent(measureContentHeight());
        }
      },
      {once: true},
    );
  }
}

export function onRouteUpdate({location}) {
  sync(location);
}

export default {onRouteUpdate};
