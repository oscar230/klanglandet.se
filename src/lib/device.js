import { readable } from 'svelte/store';
import { browser } from '$app/environment';

function getIsDesktop() {
  return window.innerWidth / window.innerHeight > 0.8 && window.innerWidth > 1024;
}

export const isDesktop = readable(false, (set) => {
  if (!browser) return;

  set(getIsDesktop());
  const handleResize = () => set(getIsDesktop());
  window.addEventListener('resize', handleResize);
  return () => window.removeEventListener('resize', handleResize);
});
