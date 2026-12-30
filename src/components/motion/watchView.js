// Shared observers tell elements when they come onto the screen and when they
// have left it, so animations play every time, from either direction.
//
// An element is "in" once part of it is clearly on the screen. It is "out" only
// when all of it has left, so nothing resets or flickers while it is visible.

const watched = new WeakMap();
let enter;
let leave;

function update(element, isIn, above) {
  const item = watched.get(element);
  if (!item || item.isIn === isIn) return;
  item.isIn = isIn;
  item.onChange(isIn, above);
}

/**
 * Calls onChange(isIn, above) on every change. When an element has left, above
 * says that it left at the top, so it will come back from there.
 */
export function watchView(element, onChange) {
  // The top 60px are behind the header.
  enter ??= new IntersectionObserver(
    (entries) =>
      entries.forEach(({ target, isIntersecting }) => {
        if (isIntersecting) update(target, true, false);
      }),
    { rootMargin: "-60px 0px -10% 0px" }
  );
  leave ??= new IntersectionObserver((entries) =>
    entries.forEach(({ target, isIntersecting, boundingClientRect }) => {
      if (!isIntersecting) update(target, false, boundingClientRect.top < 0);
    })
  );

  // Tells the start-up script in layout.js that animations are running.
  window.__motionReady = true;

  watched.set(element, { onChange, isIn: undefined });
  leave.observe(element);
  enter.observe(element);
  return () => {
    watched.delete(element);
    leave.unobserve(element);
    enter.unobserve(element);
  };
}

/**
 * For animations made in CSS: data-in is there while the element is on the
 * screen, and data-above when it last left at the top.
 */
export function markInView(element) {
  return watchView(element, (isIn, above) => {
    element.toggleAttribute("data-in", isIn);
    if (!isIn) element.toggleAttribute("data-above", above);
  });
}
