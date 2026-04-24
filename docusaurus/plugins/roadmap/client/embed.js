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
    return;
  }

  document.body.classList.toggle('modal-embed', embed);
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

function handleEmbedKeydown(event) {
  if (event.key !== 'Escape') return;
  if (!document.body.classList.contains('modal-embed')) return;
  postCloseToParent();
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
}

export function onRouteUpdate({location}) {
  sync(location);
}

export default {onRouteUpdate};
