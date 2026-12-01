/**
 * Shared scroll-reveal engine.
 *
 * Every revealable element on the page registers here, so a list of forty cards
 * costs one IntersectionObserver and one scroll listener rather than forty of
 * each.
 *
 * Reveal is decided two ways, and whichever fires first wins:
 *
 * 1. An IntersectionObserver, which is the cheap path.
 * 2. A rect measurement on scroll, resize and at registration time.
 *
 * The second path exists because an element that is hidden until an observer
 * callback arrives is an element that stays hidden forever if that callback
 * never comes — which happens in embedded webviews, print-to-PDF renderers and
 * some automation contexts. The fallback costs one rAF-throttled measurement
 * per scroll event and stops entirely once everything has been revealed.
 */

type RevealAction = (element: HTMLElement) => void;

/** Elements waiting to enter the viewport, each with what to do when they do. */
const pending = new Map<HTMLElement, RevealAction>();

const addVisibleClass: RevealAction = (element) => element.classList.add("is-visible");

let observer: IntersectionObserver | null = null;
let resizeObserver: ResizeObserver | null = null;
let listening = false;
let frame = 0;

/** Reveal slightly before the element reaches the bottom edge of the viewport. */
const VIEWPORT_BIAS = 0.92;

function reveal(element: HTMLElement) {
  const action = pending.get(element);
  pending.delete(element);
  observer?.unobserve(element);
  action?.(element);
  if (pending.size === 0) stopListening();
}

function measure() {
  frame = 0;
  const viewport = window.innerHeight || document.documentElement.clientHeight;

  for (const element of Array.from(pending.keys())) {
    const rect = element.getBoundingClientRect();
    if (rect.top < viewport * VIEWPORT_BIAS && rect.bottom > 0) reveal(element);
  }
}

function schedule() {
  if (frame) return;
  frame = requestAnimationFrame(measure);
}

function startListening() {
  if (listening) return;
  listening = true;

  window.addEventListener("scroll", schedule, { passive: true });
  window.addEventListener("resize", schedule, { passive: true });

  // Content can move into view without a scroll — a web font swapping in or a
  // late image resolving both shift the page. Re-measure whenever the document
  // changes height, and once more after fonts and load settle.
  if (typeof ResizeObserver !== "undefined") {
    resizeObserver = new ResizeObserver(schedule);
    resizeObserver.observe(document.documentElement);
  }

  window.addEventListener("load", schedule);
  document.fonts?.ready.then(schedule).catch(() => {});
}

function stopListening() {
  if (!listening) return;
  listening = false;

  window.removeEventListener("scroll", schedule);
  window.removeEventListener("resize", schedule);
  window.removeEventListener("load", schedule);

  resizeObserver?.disconnect();
  resizeObserver = null;

  if (frame) {
    cancelAnimationFrame(frame);
    frame = 0;
  }
}

function getObserver() {
  if (observer || typeof IntersectionObserver === "undefined") return observer;

  observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) reveal(entry.target as HTMLElement);
      }
    },
    { rootMargin: "0px 0px -8% 0px", threshold: 0.05 },
  );

  return observer;
}

/**
 * Register elements for reveal. Returns a cleanup function.
 *
 * `action` defaults to adding the `is-visible` class; pass a callback to run
 * something else — a counter starting, for instance — on the same trigger.
 */
export function registerReveal(
  elements: HTMLElement[],
  action: RevealAction = addVisibleClass,
): () => void {
  if (typeof window === "undefined") return () => {};

  for (const element of elements) {
    pending.set(element, action);
    getObserver()?.observe(element);
  }

  startListening();
  schedule();

  return () => {
    for (const element of elements) {
      pending.delete(element);
      observer?.unobserve(element);
    }
    if (pending.size === 0) stopListening();
  };
}
