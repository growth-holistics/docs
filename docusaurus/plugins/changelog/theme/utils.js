import useIsBrowser from '@docusaurus/useIsBrowser';

export function checkIsInIframe() {
  const isBrowser = useIsBrowser();
  return isBrowser && (window.location !== window.parent.location);
}