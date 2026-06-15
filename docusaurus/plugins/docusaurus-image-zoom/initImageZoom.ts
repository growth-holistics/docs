declare const Zooming: any;

function isSvgSrc(src: string): boolean {
  return new URL(src).pathname.endsWith('.svg');
}

function addSvgZoom(): void {
  document.querySelectorAll<HTMLImageElement>('.markdown img').forEach((img) => {
    if (!isSvgSrc(img.src) || img.dataset.svgZoom) return;
    img.dataset.svgZoom = '1';
    img.style.cursor = 'zoom-in';

    img.addEventListener('click', () => {
      const overlay = document.createElement('div');
      overlay.style.cssText = `
        position:fixed; inset:0; z-index:9999;
        background:rgba(255,255,255,0);
        display:flex; align-items:center; justify-content:center;
        cursor:zoom-out; transition:background 0.3s ease;
      `;

      const zoomedImg = document.createElement('img');
      zoomedImg.src = img.src;
      zoomedImg.alt = img.alt;
      zoomedImg.style.cssText = `
        max-width:90vw; max-height:90vh; object-fit:contain;
        transform:scale(0.8); transition:transform 0.3s ease;
      `;

      overlay.appendChild(zoomedImg);

      const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') close(); };

      const close = () => {
        zoomedImg.style.transform = 'scale(0.8)';
        overlay.style.background = 'rgba(255,255,255,0)';
        document.removeEventListener('keydown', onKey);
        setTimeout(() => overlay.remove(), 300);
      };

      overlay.addEventListener('click', close);
      document.addEventListener('keydown', onKey);

      document.body.appendChild(overlay);
      requestAnimationFrame(() => {
        overlay.style.background = 'rgba(255,255,255,0.95)';
        zoomedImg.style.transform = 'scale(1)';
      });
    });
  });
}

export function onRouteDidUpdate(): void {
  addSvgZoom();

  new Zooming({
    customSize: '100%',
    bgOpacity: 0.95,
    scaleBase: 0.8,
  }).listen('.markdown img:not([data-svg-zoom]):not([data-no-zoom])');
}
