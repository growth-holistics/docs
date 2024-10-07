export function onRouteDidUpdate(): void {
  const activeItems = [...document.querySelectorAll('.menu__link.menu__link--active')];
  const activeItem = activeItems.pop();
  if (activeItem) {
    // scrollIntoView have no effect on items that are hidden, so we setTimeout to wait until all
    // parent categories are expanded
    setTimeout(() => activeItem.scrollIntoView({ behavior: "smooth", block: "nearest" }), 100)
  }
}
