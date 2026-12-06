<script>
  import Curve from './Curve.svelte';
  import FadeIn from './FadeIn.svelte';
  import Header from './Header.svelte';

  let { children } = $props();
</script>

<!--
  Shared layout of the long-form pages (festival, Konstbrigaden): header, a
  centred column of 50vw / 40rem-wide blocks, and the blue + pink curves.
  The page's own markup is passed in as `children`; the :global() selectors
  below only ever match inside this component's own .content-page wrapper.
-->
<div class="content-page">
  <Header />
  <FadeIn>
    <section class="content-page__content">
      {@render children()}
    </section>
  </FadeIn>
  <Curve color="blue" placement="top-right" />
  <Curve color="pink" placement="bottom-right" />
</div>

<style>
  .content-page {
    position: relative;
  }

  .content-page :global(h1) {
    text-align: center;
  }

  .content-page__content {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 2rem;
    padding-bottom: 16rem;
    margin-top: 4rem;
  }

  .content-page__content :global(div) {
    width: 50vw;
    max-width: 40rem;
  }

  .content-page__content :global(h2) {
    margin-bottom: 1rem;
  }

  .content-page__content :global(p) {
    margin: 1rem 0;
  }

  @media screen and (max-width: 1024px) {
    .content-page__content {
      padding-bottom: 10rem;
    }

    .content-page__content :global(div) {
      width: 90vw;
    }
  }
</style>
