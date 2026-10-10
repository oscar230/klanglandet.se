<script>
  import Curve from '$lib/components/Curve.svelte';
  import FadeIn from '$lib/components/FadeIn.svelte';
  import Header from '$lib/components/Header.svelte';
</script>

<div class="the-festival-page">
  <Header />
  <FadeIn>
    <section class="the-festival-page__content">
      <div>
        <h1>Klanglandet Festival</h1>
        <nav>
          <a class="link" href="/om-oss/">Om oss</a>
          <a class="link" href="/kontakt/">Kontakt</a>
        </nav>
      </div>
      <div>
        <h1>Tack!</h1>
        <p>Tack för att ni besökte oss i Östanås i år, vår tredje upplaga av Klanglandet festival. Om du vill engagera dig i vår ideella förening och skapa nästa års upplaga av festivalen, hör gärna av dig till oss.<br />Mail: <a href="mailto:hej@klanglandet.se" class="link-inline">hej@klanglandet.se</a></p>
        <p>Ha en fortsatt fin sommar.</p>
        <p>Mvh Klanglandet crew.</p>
      </div>
      <div class="the-festival-page__content__poster">
        <enhanced:img
          src="$lib/images/wide.jpg"
          sizes="(max-width: 1024px) 90vw, min(50vw, 40rem)"
          alt="En rosa och grön affish av en blomma, all informativ text i bilden återfinns i brödtexten på denna sida."
        />
      </div>
    </section>
  </FadeIn>
  <Curve color="blue" />
  <Curve color="pink" />
</div>

<style>
  .the-festival-page {
    position: relative;
  }

  .the-festival-page h1 {
    text-align: center;
  }

  .the-festival-page__content {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 2rem;
    padding-bottom: 16rem;
    margin-top: 4rem;
  }

  .the-festival-page__content div {
    width: 50vw;
    max-width: 40rem;
  }

  .the-festival-page__content nav {
    display: flex;
    gap: 1rem;
    flex-wrap: wrap;
    align-items: center;
    justify-content: center;
  }

  .the-festival-page__content h2 {
    margin-bottom: 1rem;
  }

  .the-festival-page__content p {
    margin: 1rem 0;
  }

  .the-festival-page :global(.curve--blue) {
    position: absolute;
    transform: rotateX(180deg);
    top: -1rem;
    right: -1rem;
    z-index: -1;
    max-width: 40%;
    height: auto;
  }

  .the-festival-page :global(.curve--pink) {
    position: absolute;
    right: -1rem;
    bottom: 0;
    height: 20%;
    width: auto;
    z-index: -1;
  }

  .the-festival-page__btn-container {
    display: flex;
    flex-direction: column;
    align-items: center;
    margin: 2rem 0;
  }

  .the-festival-page__content__poster {
    height: auto;
    width: 50vw;
    max-width: 40rem;
  }

  @media screen and (max-width: 1024px) {
    .the-festival-page :global(.curve--pink) {
      height: auto;
      max-width: 100%;
    }

    .the-festival-page :global(.curve--blue) {
      max-width: 65%;
    }

    .the-festival-page__content {
      padding-bottom: 10rem;
    }

    .the-festival-page :global(.buy-button) {
      font-size: 1.3rem;
      background-color: var(--bg-black);
      margin-bottom: 2rem;
    }

    .the-festival-page__content div {
      width: 90vw;
    }

    .the-festival-page__content__poster {
      height: auto;
      width: 90vw;
    }
  }
</style>
