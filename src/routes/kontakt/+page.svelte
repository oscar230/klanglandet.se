<script>
  import Seo from '$lib/components/Seo.svelte';
  import Curve from '$lib/components/Curve.svelte';
  import FadeIn from '$lib/components/FadeIn.svelte';
  import Header from '$lib/components/Header.svelte';
  import SocialMedia from '$lib/components/SocialMedia.svelte';
</script>

<Seo title="Kontakt" description="Undrar du över något? Tveka inte med att kontakta Klanglandet via hej@klanglandet.se." path="/kontakt/" />

<div class="contact-page">
  <Header />
  <FadeIn>
    <h1>Kontakt</h1>
    <div class="contact-page__content">
      <p>Undrar du över något? Tveka inte med att kontakta oss.<br />Mail: <a href="mailto:hej@klanglandet.se" class="link-inline">hej@klanglandet.se</a></p>
      <SocialMedia />
    </div>
  </FadeIn>
  <Curve color="blue" placement="top-right" />
  <Curve color="green" placement="bottom-left" />
</div>

<style>
  .contact-page {
    position: relative;
    min-height: 100vh;
  }

  .contact-page h1 {
    text-align: center;
    margin-bottom: 2rem;
    margin-top: 4rem;
  }

  .contact-page__content {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 4rem;
  }

  @media screen and (max-width: 1024px) {
    .contact-page {
      text-align: center;
    }
  }
</style>
