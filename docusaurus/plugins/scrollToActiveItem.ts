export function onRouteDidUpdate(): void {
  const activeItem = document.querySelector('.menu__link.menu__link--active');
  if (activeItem) activeItem.scrollIntoViewIfNeeded();
}
