<script>
  import { goto } from '$app/navigation';
  import { page } from '$app/stores';
  import { fadeScale } from '$lib/transitions.js';
  import BuyButton from './BuyButton.svelte';

  let { toggle } = $props();

  function navigateHome() {
    toggle();
    goto('/');
  }

  const navLinks = [
    { href: '/festival/', label: 'Festivalen' },
    { href: '/konstbrigaden/', label: 'Konstbrigaden' },
    { href: '/om-oss/', label: 'Om oss' },
  ];
</script>

<section class="mobile-nav__container">
  <nav class="mobile-nav" in:fadeScale={{ duration: 500 }}>
    {#each navLinks as link}
      <a
        href={link.href}
        onclick={toggle}
        class={$page.url.pathname === link.href ? 'active' : ''}
      >{link.label}</a>
    {/each}
  </nav>
  <BuyButton>Köp biljetter</BuyButton>
  <figure class="mobile-nav__logo" onclick={navigateHome}>
    <enhanced:img src="$lib/images/logo-round.png" alt="Klanglandet logo. Round image with flowers and sun." />
  </figure>
</section>

<style>
  .mobile-nav__container {
    height: 100vh;
    position: absolute;
    left: -1rem;
    top: -1rem;
    width: calc(100% + 2rem);
    background-color: var(--bg-black);
    z-index: 100;

    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: flex-end;
    gap: 3rem;
    padding: 1rem;
  }

  .mobile-nav {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 1rem;
    justify-content: center;
  }

  .mobile-nav a {
    font-family: var(--font-heading);
    text-transform: uppercase;
    font-size: 2.4rem;
  }

  .mobile-nav :global(.active) {
    color: var(--pink)
  }

  .mobile-nav__container :global(.buy-button) {
    font-size: 1.3rem;
    background-color: var(--bg-black);
    margin-bottom: 30%;
  }

  .mobile-nav__logo {
    max-width: 50%;
    cursor: pointer;
    transition: transform .15s;
  }

  .mobile-nav__logo:active {
    transform: scale(0.9);
  }
</style>
