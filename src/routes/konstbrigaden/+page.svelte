<script>
  import Seo from '$lib/components/Seo.svelte';
  import Curve from '$lib/components/Curve.svelte';
  import FadeIn from '$lib/components/FadeIn.svelte';
  import Header from '$lib/components/Header.svelte';
</script>

<Seo title="Konstbrigaden" description="Konstbrigaden är ett konstnärskollektiv inom Klanglandets kulturförening som arrangerar utställningar, konstnärsresidens och konstmarknader i Sverige." path="/konstbrigaden/" />

<div class="konstbrigaden-page">
  <Header />
  <FadeIn>
    <section class="konstbrigaden-page__content">
      <div>
        <img class="konstbrigaden-page__content__logo" src="/images/konstbrigaden/logo.svg" alt="Konstbrigadens abstrakta logotyp utan text" width="161" height="183" />
        <h1>KONSTBRIGADEN</h1>
        <p class="subtitle">Konstbrigaden är ett konstnärskollektiv inom Klanglandets kulturförening som
arrangerar utställningar, konstnärsresidens och konstmarknader i Sverige.</p>
      </div>
      <div>
        <h2>Om Konstbrigaden</h2>
        <p>Konstbrigaden är ett konstnärskollektiv grundat 2026 och kureras av Alice Ekelöf och Olof Kolthoff Guldbrandsson inom Klanglandets kulturförening</p>
      </div>
      <div class="konstbrigaden-page__content__poster">
        <enhanced:img src="$lib/images/konstbrigaden/alice-olof.jpg" sizes="(max-width: 1024px) 90vw, min(50vw, 40rem)" loading="lazy" alt="Alice Ekelöf och Olof Kolthoff Guldbrandsson i ett rum fullt av speglar" />
      </div>
      <div>
        <p><i>Konstbrigaden är ett ideellt initiativ och en plattform för samtida konst, där konstnärer ges möjlighet att mötas, arbeta och utveckla sina praktiker i dialog med varandra.</i></p>
        <p>Genom utställningar, konstnärsresidens och gemensamma processer vill Konstbrigaden skapa utrymme för olika uttryck, perspektiv och arbetssätt. Vi ser konsten som en process i rörelse, där idéer formas genom möten mellan människor, material och sammanhang.</p>
        <p>Konstbrigaden drivs med ambitionen att stötta konstnärer och deras arbete genom att skapa möjligheter att visa och undersöka vår nutids aktuella ämnen tillsammans. Vi vill bygga en inkluderande plattform där både etablerade och nya konstnärliga röster kan ta plats, och där publiken får möjlighet att möta samtida konst på nära håll.</p>
        <p>Framför allt vill vi hylla kulturen och ha roligt medan vi gör det!</p>
      </div>
      <div>
        <h2>Kontakta oss!</h2>
        <p>Du kanske är konstnär som söker ett nytt sammanhang? Eller så har du roliga idéer för samarbete!</p>
        <p>Kontakta oss via <a href="mailto:hej@klanglandet.se" class="link-inline">hej@klanglandet.se</a></p>
      </div>
    </section>
  </FadeIn>
  <Curve color="blue" />
  <Curve color="pink" />
</div>

<style>
  .konstbrigaden-page {
    position: relative;
  }

  .konstbrigaden-page h1 {
    text-align: center;
  }

  .konstbrigaden-page__content {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 2rem;
    padding-bottom: 16rem;
    margin-top: 4rem;
  }

  .konstbrigaden-page__content div {
    width: 50vw;
    max-width: 40rem;
  }

  .konstbrigaden-page__content h2 {
    margin-bottom: 1rem;
  }

  .konstbrigaden-page__content p {
    margin: 1rem 0;
  }

  .konstbrigaden-page__content__poster {
    height: auto;
    width: 50vw;
    max-width: 40rem;
  }

  .konstbrigaden-page__content__logo {
    display: block;
    margin: auto;
    height: auto;
    width: 20vw;
    max-width: 40rem;
    transform: scale(1.25);
    /* The logo is dark; invert it so it's visible on the dark theme */
    filter: invert(1);
  }

  .konstbrigaden-page :global(.curve--blue) {
    position: absolute;
    transform: rotateX(180deg);
    top: -1rem;
    right: -1rem;
    z-index: -1;
    max-width: 40%;
    height: auto;
  }

  .konstbrigaden-page :global(.curve--pink) {
    position: absolute;
    right: -1rem;
    bottom: 0;
    height: 20%;
    width: auto;
    z-index: -1;
  }

  @media screen and (max-width: 1024px) {
    .konstbrigaden-page :global(.curve--pink) {
      height: auto;
      max-width: 100%;
    }

    .konstbrigaden-page :global(.curve--blue) {
      max-width: 65%;
    }

    .konstbrigaden-page__content {
      padding-bottom: 10rem;
    }

    .konstbrigaden-page__content div {
      width: 90vw;
    }

    .konstbrigaden-page__content__poster {
      height: auto;
      width: 90vw;
    }
  }
</style>
