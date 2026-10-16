// Whether to tone animations down. Only when the site setting "Respect the
// reduce-motion setting" is on (the layout then marks <html data-calm>) AND the
// visitor's device asks for less motion. Off by default, like Joshua's site.
export function prefersCalm() {
  if (typeof window === "undefined") return false;
  return document.documentElement.hasAttribute("data-calm") && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
