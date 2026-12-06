<script>
  import Seo from '$lib/components/Seo.svelte';
  import { TICKET_URL } from '$lib/links.js';
  import Curve from '$lib/components/Curve.svelte';
  import BuyButton from '$lib/components/BuyButton.svelte';
  import FadeIn from '$lib/components/FadeIn.svelte';
</script>

<Seo title="Klanglandet" description="Klanglandet är en ideell kulturförening som arrangerar en festival." path="/" />

<div class="landing-page">
  <h1 class="visually-hidden">Klanglandet</h1>
  <header class="landing-page__header">
    <BuyButton>Köp biljetter</BuyButton>
  </header>
  <FadeIn delay={0.3}>
    <section class="landing-page__hero">
      <figure>
        <enhanced:img src="$lib/images/logo-round.png" alt="Klanglandets logotyp, en rund bild med blommor och sol" />
      </figure>
      <nav class="landing-page__nav">
        <a href="/festival/" class="landing-page__link">Festivalen</a>
        <a href="/konstbrigaden/" class="landing-page__link">Konstbrigaden</a>
        <a href="/om-oss/" class="landing-page__link">Om oss</a>
        <div class="landing-page__cta">
          <a
            href={TICKET_URL}
            target="_blank"
            rel="noopener noreferrer"
            class="landing-page__link"
          >Köp biljetter här</a>
          <svg class="landing-page__arrow" width="74" height="24" viewBox="0 0 74 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <path d="M73.0607 13.0607C73.6464 12.4749 73.6464 11.5251 73.0607 10.9393L63.5147 1.3934C62.9289 0.807612 61.9792 0.807612 61.3934 1.3934C60.8076 1.97918 60.8076 2.92893 61.3934 3.51472L69.8787 12L61.3934 20.4853C60.8076 21.0711 60.8076 22.0208 61.3934 22.6066C61.9792 23.1924 62.9289 23.1924 63.5147 22.6066L73.0607 13.0607ZM0 13.5H72V10.5H0V13.5Z" />
          </svg>
        </div>
        <div class="landing-page__buy-mobile">
          <BuyButton>KÖP BILJETTER<br />16-18 Juli</BuyButton>
        </div>
      </nav>
    </section>
  </FadeIn>

  <section class="landing-page__curves">
    <Curve color="pink" />
    <Curve color="yellow" />
    <Curve color="blue" />
    <Curve color="green" />
  </section>
</div>

<style>
  .landing-page {
    position: relative;
    z-index: 0;
    min-height: 100vh;
  }

  .landing-page__header {
    display: flex;
    justify-content: flex-end;
  }

  .landing-page__hero {
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 3rem;
    position: relative;
    z-index: 2;
  }

  .landing-page__hero figure {
    max-width: 26rem;
  }

  .landing-page__nav {
    display: flex;
    flex-direction: column;
    gap: 1.5rem;
    min-width: 26rem;
  }

  .landing-page__link {
    font-size: 2.25rem;
    font-family: var(--font-heading);
    text-transform: uppercase;

    transition: margin-left .3s;
  }

  .landing-page__link:hover {
    margin-left: .5rem;
  }

  .landing-page__cta {
    margin-top: 2rem;
    display: flex;
    align-items: center;
    gap: 1rem;

    transition: gap .3s;
  }

  .landing-page__cta:hover {
    gap: 2rem;
  }

  .landing-page__buy-mobile {
    display: none;
  }

  .landing-page__arrow path {
    fill: var(--yellow);
  }

  .landing-page__curves {
    width: 100%;
  }

  .landing-page :global(.curve) {
    position: absolute;
    max-width: 75%;
    bottom: 0rem;
    height: auto;
  }

  .landing-page :global(.curve--yellow) {
    left: -1rem;
    max-width: 58%;
  }

  .landing-page :global(.curve--pink) {
    right: -1rem;
    max-width: 76%;
  }

  .landing-page :global(.curve--blue) {
    right: -1rem;
    max-width: 48%;
  }

  .landing-page :global(.curve--green) {
    left: -1rem;
    max-width: 45%;
  }

  @media screen and (max-width: 1024px) {
    .landing-page__header,
    .landing-page__cta {
      display: none;
    }

    .landing-page__buy-mobile {
      display: block;
    }

    .landing-page__hero {
      flex-direction: column;
      gap: 1rem;
    }

    .landing-page__hero figure {
      max-width: 80%;
      padding: 3rem 0 1rem;
    }

    .landing-page__nav {
      align-items: center;
      min-width: 0;
    }

    .landing-page__nav :global(.buy-button) {
      margin-top: 1.5rem;
      font-size: 1.3rem;
      background-color: var(--bg-black);
    }

    .landing-page :global(.curve--yellow) {
      max-width: 64%;
    }

    .landing-page :global(.curve--pink) {
      max-width: 85%;
    }

    .landing-page :global(.curve--blue) {
      max-width: 55%;
    }

    .landing-page :global(.curve--green) {
      max-width: 52%;
    }
  }
</style>
