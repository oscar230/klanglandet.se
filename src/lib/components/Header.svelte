<script>
  import { page } from '$app/state';
  import { mainNav } from '$lib/nav.js';
  import BuyButton from './BuyButton.svelte';
  import MobileNav from './MobileNav.svelte';

  let isOpen = $state(false);

  function toggleMenu() {
    isOpen = !isOpen;
  }

  // Lock page scroll while the mobile menu is open. The cleanup also runs if
  // the header is destroyed with the menu open (e.g. browser Back), so the
  // page can never stay locked.
  $effect(() => {
    if (!isOpen) return;
    const scrollY = window.scrollY;
    const { position, top, width } = document.body.style;
    Object.assign(document.body.style, { position: 'fixed', top: `-${scrollY}px`, width: '100%' });
    return () => {
      Object.assign(document.body.style, { position, top, width });
      window.scrollTo(0, scrollY);
    };
  });

  // The menu only exists below the desktop breakpoint; close it if the
  // window is resized past it.
  $effect(() => {
    const desktop = window.matchMedia('(min-width: 1025px)');
    const closeOnDesktop = (event) => {
      if (event.matches) isOpen = false;
    };
    desktop.addEventListener('change', closeOnDesktop);
    return () => desktop.removeEventListener('change', closeOnDesktop);
  });
</script>

<svelte:window onkeydown={(event) => event.key === 'Escape' && (isOpen = false)} />

<header class="header">
  <div class="header__section">
    <figure class="header__logo">
      <a href="/">
        <enhanced:img src="$lib/images/logo-round.png" alt="Klanglandet, till startsidan" />
      </a>
    </figure>
    <nav class="header__nav">
      {#each mainNav as link}
        <a
          href={link.href}
          class={page.url.pathname === link.href ? 'active' : ''}
          aria-current={page.url.pathname === link.href ? 'page' : undefined}
        >{link.label}</a>
      {/each}
    </nav>
  </div>
  <div class="header__cta">
    <BuyButton>Köp biljetter</BuyButton>
  </div>
  <button
    type="button"
    id="header__hamburger"
    aria-label="Meny"
    aria-expanded={isOpen}
    aria-controls="mobile-nav"
    onclick={toggleMenu}
    class={isOpen ? 'open' : ''}
  >
    <span></span>
    <span></span>
    <span></span>
    <span></span>
    <span></span>
    <span></span>
  </button>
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
  /* A real <button> now: neutralise the global button look (pill border,
     padding, fill on hover) so it stays the plain three-bar icon. */
  #header__hamburger {
    appearance: none;
    border: none;
    border-radius: 0;
    background: transparent;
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

  /* Desktop vs mobile is decided here in CSS (not in JS) so the prerendered
     HTML already has the right header and nothing shifts after hydration. */
  #header__hamburger {
    display: none;
  }

  @media screen and (max-width: 1024px) {
    .header__nav,
    .header__cta {
      display: none;
    }

    #header__hamburger {
      display: block;
    }
  }
</style>
