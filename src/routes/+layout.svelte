<script>
  import '../app.css';
  import { afterNavigate } from '$app/navigation';
  import Footer from '$lib/components/Footer.svelte';

  let { children } = $props();

  afterNavigate(() => {
    window.scrollTo(0, 0);
  });
</script>

{@render children()}
<Footer />
