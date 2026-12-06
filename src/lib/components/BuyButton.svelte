<script>
  import { TICKET_URL } from '$lib/links.js';

  let { children } = $props();
</script>

<a class="buy-button button-lookalike" href={TICKET_URL} target="_blank" rel="noopener noreferrer">
  {@render children?.()}
</a>

<style>
  .buy-button {
    display: inline-block;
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
