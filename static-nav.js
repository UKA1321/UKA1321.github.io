// GitHub Pages serves this report as static HTML. Force cross-page links to
// use full document navigation so Vinext does not request an RSC server.
document.addEventListener(
  "click",
  (event) => {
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

    const anchor = event.target.closest("a[href]");
    if (!anchor || anchor.target || anchor.hasAttribute("download")) {
      return;
    }

    const destination = new URL(anchor.href, window.location.href);
    if (destination.origin !== window.location.origin) {
      return;
    }

    const currentPath = window.location.pathname.replace(/\/$/, "") || "/";
    const nextPath = destination.pathname.replace(/\/$/, "") || "/";
    if (currentPath === nextPath && destination.search === window.location.search) {
      return;
    }

    event.preventDefault();
    event.stopImmediatePropagation();
    window.location.assign(destination.href);
  },
  true,
);
