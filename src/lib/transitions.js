import { cubicOut } from 'svelte/easing';

export function fadeScale(node, { delay = 0, duration = 500 } = {}) {
  return {
    delay,
    duration,
    css: (t) => {
      const eased = cubicOut(t);
      return `opacity: ${eased}; transform: scale(${0.9 + eased * 0.1})`;
    },
  };
}
