import { useEffect, useRef } from "react";

/**
 * Fades elements up as they enter the viewport.
 * Attach the ref to a container; it and every descendant with `data-reveal`
 * get `data-revealed` once visible. Stagger with `style={{ "--index": i }}`.
 */
export function useReveal<T extends HTMLElement = HTMLDivElement>(
  options: IntersectionObserverInit = { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
) {
  const ref = useRef<T>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;

    const targets = [
      ...(root.hasAttribute("data-reveal") ? [root] : []),
      ...root.querySelectorAll<HTMLElement>("[data-reveal]"),
    ];

    if (!("IntersectionObserver" in window)) {
      targets.forEach((el) => el.setAttribute("data-revealed", ""));
      return;
    }

    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.setAttribute("data-revealed", "");
        observer.unobserve(entry.target);
      }
    }, options);

    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return ref;
}
