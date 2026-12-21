import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

function openHashTarget(id: string) {
  const el = id === 'changes' ? document.querySelector<HTMLElement>('#changes h2') : document.getElementById(id);
  if (!el) return null;

  let node: HTMLElement | null = el;
  while (node) {
    if (node instanceof HTMLDetailsElement) {
      node.open = true;
    }
    node = node.parentElement;
  }

  el.dispatchEvent(new CustomEvent('bureau:hash-open', { bubbles: true, detail: { id } }));

  const heading = el.matches('h1, h2, h3')
    ? el
    : el.querySelector<HTMLElement>('h1, h2, h3, summary');
  const focusEl = heading ?? el;
  if (!focusEl.hasAttribute('tabindex')) {
    focusEl.setAttribute('tabindex', '-1');
  }
  focusEl.focus({ preventScroll: true });
  el.scrollIntoView({ behavior: 'instant', block: 'start' });
  return el;
}

/** При смене маршрута: к началу или к якорю, если он есть. */
export function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const id = hash.replace(/^#/, '');
      let frames = 0;
      let frame: number;
      const tick = () => {
        const el = openHashTarget(id);
        if (el) return;
        if (frames++ < 10) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
      return () => cancelAnimationFrame(frame);
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [pathname, hash]);

  return null;
}
