<script>
  let { children } = $props();

  function navigate() {
    window.open('https://billetto.se/e/klanglandet-2027-biljetter-2098225?bref=eyJzIjoiYmlsbGV0dG8gYWR2ZXJ0aXNpbmciLCJtIjoiYmlsbGV0dG8iLCJjIjoic2hhcmUiLCJjbyI6IjItZXAtU0UiLCJ0IjoxNzk2NTUyNzkxfQ%3D%3D', '_blank');
  }
</script>

<button class="buy-button" onclick={navigate}>
  {@render children?.()}
</button>

<style>
  .buy-button {
    cursor: pointer;
    transition: background-color .4s, color .3s, transform .15s;
  }

  .buy-button:active {
    background-color: var(--yellow);
    color: var(--bg-black);
    transform: scale(0.9);
  }

  /* Default mobile sizing; several pages' own CSS used to leak this
     unscoped onto every .buy-button on screen, so it's centralized here. */
  @media screen and (max-width: 1024px) {
    .buy-button {
      font-size: 1.3rem;
      background-color: var(--bg-black);
      margin-bottom: 2rem;
    }
  }
</style>
