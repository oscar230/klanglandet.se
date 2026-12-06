import { cubicOut } from 'svelte/easing';

export function fadeScale(node, { delay = 0, duration = 500 } = {}) {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  return {
    delay: reduceMotion ? 0 : delay,
    duration: reduceMotion ? 0 : duration,
    css: (t) => {
      const eased = cubicOut(t);
      return `opacity: ${eased}; transform: scale(${0.9 + eased * 0.1})`;
    },
  };
}
