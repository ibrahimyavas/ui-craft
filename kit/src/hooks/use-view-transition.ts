import { useCallback } from "react";
import { flushSync } from "react-dom";

type ViewTransitionLike = { finished: Promise<void>; ready: Promise<void> };
type DocWithVT = Document & {
  startViewTransition?: (update: () => void | Promise<void>) => ViewTransitionLike;
};

export interface ViewTransitionOptions {
  /** Added to <html> for the duration, so CSS can pick a direction: `html[data-vt="back"]`. */
  direction?: "forward" | "back" | (string & {});
}

/**
 * Runs a state change inside the View Transitions API when the browser supports it and the
 * user allows motion; otherwise just runs it. The update is flushed synchronously so the
 * browser snapshots the new DOM.
 *
 *   const startTransition = useViewTransition();
 *   startTransition(() => setPage("detail"), { direction: "forward" });
 *   startTransition(() => navigate("/about"));            // React Router
 *
 * Shared elements: give the same `style={{ viewTransitionName: "card-42" }}` to the element on
 * both pages (unique per page). Styles for ::view-transition-* live in motion mode
 * references/page-transitions.md.
 */
export function useViewTransition() {
  return useCallback((update: () => void, options: ViewTransitionOptions = {}) => {
    const doc = document as DocWithVT;
    const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (!doc.startViewTransition || reduced) {
      update();
      return Promise.resolve();
    }
    const root = document.documentElement;
    if (options.direction) root.dataset.vt = options.direction;
    const vt = doc.startViewTransition(() => {
      flushSync(update);
    });
    return vt.finished.finally(() => {
      if (options.direction) delete root.dataset.vt;
    });
  }, []);
}
