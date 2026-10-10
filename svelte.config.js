import adapter from '@sveltejs/adapter-static';

/** @type {import('@sveltejs/kit').Config} */
const config = {
  kit: {
    adapter: adapter({
      pages: 'build',
      assets: 'build',
      // Every real route is prerendered to its own static HTML; this fallback
      // shell is only used for genuinely unmatched paths (served as the S3
      // bucket's error document / SERVER_PAGE404 locally), where it hydrates
      // and renders the root +error.svelte client-side.
      fallback: '404.html',
      precompress: false,
      strict: true,
    }),
  },
};

export default config;
