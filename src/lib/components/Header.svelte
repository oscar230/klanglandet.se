<script>
  import { page } from '$app/stores';
  import { isDesktop } from '$lib/device.js';
  import BuyButton from './BuyButton.svelte';
  import MobileNav from './MobileNav.svelte';

  let isOpen = $state(false);

  function toggleMenu() {
    document.body.style.position = isOpen ? 'static' : 'fixed';
    isOpen = !isOpen;
  }

  const navLinks = [
    { href: '/festival/', label: 'Festivalen' },
    { href: '/konstbrigaden/', label: 'Konstbrigaden' },
    { href: '/om-oss/', label: 'Om oss' },
  ];
</script>

<header class="header">
  <div class="header__section">
    <figure class="header__logo">
      <a href="/">
        <enhanced:img src="$lib/images/logo-round.png" alt="Klanglandets logotyp, en rund bild med blommor och sol" />
      </a>
    </figure>
    {#if $isDesktop}
      <nav class="header__nav">
        {#each navLinks as link}
          <a href={link.href} class={$page.url.pathname === link.href ? 'active' : ''}>{link.label}</a>
        {/each}
      </nav>
    {/if}
  </div>
  {#if $isDesktop}
    <div>
      <BuyButton>Köp biljetter</BuyButton>
    </div>
  {:else}
    <div
      id="header__hamburger"
      role="button"
      tabindex="0"
      aria-label="Meny"
      aria-expanded={isOpen}
      onclick={toggleMenu}
      onkeydown={(e) => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), toggleMenu())}
      class={isOpen ? 'open' : ''}
    >
      <span></span>
      <span></span>
      <span></span>
      <span></span>
      <span></span>
      <span></span>
    </div>
  {/if}
</header>
{#if isOpen}
  <MobileNav toggle={toggleMenu} />
{/if}

<style>
  .header {
    display: flex;
    justify-content: space-between;
  }

  .header__section {
    margin-left: 3rem;
    display: flex;
    gap: 2rem;
  }

  .header__logo {
    max-width: 8rem;
    transition: transform .3s;
  }

  .header__logo:hover {
    transform: scale(1.1);
  }

  .header__nav {
    display: flex;
    flex-direction: column;
    justify-content: center;
    gap: .8rem;
    font-family: var(--font-heading);
    text-transform: uppercase;
    font-size: 1.2rem;
  }

  .header__nav a.active {
    color: var(--pink);
  }

  /* Hamburger and animation for hamburger icon */
  #header__hamburger {
    width: 60px;
    height: 45px;
    position: relative;
    z-index: 101;
    padding: 1rem;
    transform: rotate(0deg);
    transition: .5s ease-in-out;
    cursor: pointer;
  }

  #header__hamburger span {
    display: block;
    position: absolute;
    height: 4px;
    width: 50%;
    background: var(--font-white);
    opacity: 1;
    transform: rotate(0deg);
    transition: .25s ease-in-out;
  }

  #header__hamburger span:nth-child(even) {
    left: 50%;
    border-radius: 0 9px 9px 0;
  }

  #header__hamburger span:nth-child(odd) {
    left: 0px;
    border-radius: 9px 0 0 9px;
  }

  #header__hamburger span:nth-child(1),
  #header__hamburger span:nth-child(2) {
    top: 0px;
  }

  #header__hamburger span:nth-child(3),
  #header__hamburger span:nth-child(4) {
    top: 18px;
  }

  #header__hamburger span:nth-child(5),
  #header__hamburger span:nth-child(6) {
    top: 36px;
  }

  #header__hamburger.open span:nth-child(1),
  #header__hamburger.open span:nth-child(6) {
    transform: rotate(45deg);
  }

  #header__hamburger.open span:nth-child(2),
  #header__hamburger.open span:nth-child(5) {
    transform: rotate(-45deg);
  }

  #header__hamburger.open span:nth-child(1) {
    left: 5px;
    top: 7px;
  }

  #header__hamburger.open span:nth-child(2) {
    left: calc(50% - 5px);
    top: 7px;
  }

  #header__hamburger.open span:nth-child(3) {
    left: -50%;
    opacity: 0;
  }

  #header__hamburger.open span:nth-child(4) {
    left: 100%;
    opacity: 0;
  }

  #header__hamburger.open span:nth-child(5) {
    left: 5px;
    top: 29px;
  }

  #header__hamburger.open span:nth-child(6) {
    left: calc(50% - 5px);
    top: 29px;
  }
</style>
