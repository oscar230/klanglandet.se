<script>
  import '../app.css';
  import { afterNavigate } from '$app/navigation';
  import Footer from '$lib/components/Footer.svelte';

  let { children } = $props();

  afterNavigate(() => {
    window.scrollTo(0, 0);
  });
</script>

<a class="skip-link" href="#main">Hoppa till innehållet</a>
<main id="main">
  {@render children()}
</main>
<Footer />
