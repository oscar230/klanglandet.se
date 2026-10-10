<script>
  import BuyButton from '$lib/components/BuyButton.svelte';
  import Header from '$lib/components/Header.svelte';
</script>

<div class="no-match-page">
  <Header />
  <div>
    <h1>Åh nej!</h1>
    <p>Nu har du gått vilse i Klanglandet... Sidan du letar efter finns inte.</p>
    <a href="/" class="link">Gå till start</a>
    <BuyButton>köp biljetter</BuyButton>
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
</style>
