import * as React from "react";

/**
 * Tiny hash router for the playground: "#/<page>/<anchor...>?<query>".
 * The anchor may contain slashes (component ids like "blocks/heroes/x").
 * Plain "#anchor" links (from older bookmarks) land on the components page.
 */
export interface Route {
  page: string;
  anchor?: string;
  query: URLSearchParams;
}

export const DEFAULT_PAGE = "components";

export function parseHash(hash: string): Route {
  const raw = hash.replace(/^#/, "");
  const [path, qs = ""] = raw.split("?");
  const query = new URLSearchParams(qs);
  if (!path) return { page: DEFAULT_PAGE, query };
  if (!path.startsWith("/")) return { page: DEFAULT_PAGE, anchor: path, query };
  const [page, ...rest] = path.slice(1).split("/");
  return { page: page || DEFAULT_PAGE, anchor: rest.join("/") || undefined, query };
}

export const href = (page: string, anchor?: string) => `#/${page}${anchor ? `/${anchor}` : ""}`;

export function useRoute() {
  const [route, setRoute] = React.useState(() => parseHash(window.location.hash));
  React.useEffect(() => {
    const onChange = () => setRoute(parseHash(window.location.hash));
    window.addEventListener("hashchange", onChange);
    return () => window.removeEventListener("hashchange", onChange);
  }, []);
  return route;
}

/** Scrolls to the anchor after the page renders, or to the top on a page change. */
export function useScrollToRoute(route: Route, enabled = true) {
  const lastPage = React.useRef<string | null>(null);
  React.useEffect(() => {
    if (!enabled) return;
    const id = window.setTimeout(() => {
      // Read and update inside the timeout so StrictMode's double effect doesn't hide the change.
      const pageChanged = lastPage.current !== route.page;
      lastPage.current = route.page;
      const el = route.anchor ? document.getElementById(route.anchor) : null;
      if (el) el.scrollIntoView({ behavior: pageChanged ? "instant" : "smooth", block: "start" });
      else if (pageChanged) window.scrollTo({ top: 0, behavior: "instant" });
    }, 30);
    return () => window.clearTimeout(id);
  }, [route.page, route.anchor, enabled]);
}
