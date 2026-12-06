<script>
  import '../app.css';
  import { afterNavigate } from '$app/navigation';
  import Footer from '$lib/components/Footer.svelte';

  let { children } = $props();

  afterNavigate(({ type, to }) => {
    // Keep the browser's scroll restoration for Back/Forward and let
    // in-page #anchors scroll to their target.
    if (type === 'popstate' || to?.url.hash) return;
    window.scrollTo(0, 0);
  });
</script>

<a class="skip-link" href="#main">Hoppa till innehållet</a>
<main id="main">
  {@render children()}
</main>
<Footer />
