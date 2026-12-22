/** The name typed on the card also shows on the other samples down the page. It never leaves the browser. */
export function setShopName(name: string) {
  document.querySelectorAll<HTMLElement>("[data-shop-name]").forEach((el) => {
    el.dataset.was ??= el.textContent!;
    el.textContent = name ? (el.dataset.shopName || "{}").replace("{}", name) : el.dataset.was;
  });
}
