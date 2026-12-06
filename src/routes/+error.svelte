<script>
  import Seo from '$lib/components/Seo.svelte';
  import Header from '$lib/components/Header.svelte';
</script>

<Seo title="Sidan finns inte" description="Den här sidan finns inte, cykla vidare till startsidan." path="/" noindex />

<div class="no-match-page">
  <Header />
  <div>
    <h1 class="visually-hidden">Sidan finns inte</h1>
    <div class="no-match-page__image">
      <enhanced:img
        src="$lib/images/404.jpg"
        sizes="(max-width: 1024px) 90vw, min(60vw, 50rem)"
        alt="En person cyklar iväg på en gräsig stig mot skogen"
      />
    </div>
    <p>Den här sidan finns inte, cykla vidare till <a href="/" class="link-inline">startsidan</a>.</p>
  </div>
</div>

<style>
  .no-match-page {
    min-height: 100vh;
  }

  .no-match-page > div {
    padding-top: 4rem;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 2rem;
  }

  .no-match-page__image {
    width: 90vw;
    max-width: 50rem;
  }

  @media screen and (min-width: 1025px) {
    .no-match-page__image {
      width: 60vw;
    }
  }
</style>
