export function onRouteDidUpdate(): void {
  new Zooming({
    customSize: '100%',
    bgOpacity: 0.95,
    scaleBase: 0.8,
  }).listen('.markdown img');
}
