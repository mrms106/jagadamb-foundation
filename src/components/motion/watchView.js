// One shared observer tells elements when they come into view.
//
// An element is "in" once it rises above the lower edge of the screen and stays
// "in" when it leaves at the top. It goes "out" only when the visitor scrolls
// back up past it, so animations also run in reverse.

const handlers = new WeakMap();
let observer;

export function watchView(element, onChange) {
  observer ??= new IntersectionObserver(
    (entries) => {
      for (const { target, isIntersecting, boundingClientRect } of entries) {
        handlers.get(target)?.(isIntersecting || boundingClientRect.top < 0);
      }
    },
    { rootMargin: "0px 0px -10% 0px" }
  );

  // Tells the start-up script in layout.js that animations are running.
  window.__motionReady = true;

  handlers.set(element, onChange);
  observer.observe(element);
  return () => {
    handlers.delete(element);
    observer.unobserve(element);
  };
}
