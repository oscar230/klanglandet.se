<script>
  import BuyButton from './BuyButton.svelte';
  import SocialMedia from './SocialMedia.svelte';

  const currentYear = new Date().getFullYear();
</script>

<footer class="footer">
  <section class="footer__section">
    <h2>Klanglandet</h2>
    <time dateTime="2026-07-24 12:00">24-26 Juli 2026</time>
    <p>ÖSTANÅS, Värmland</p>
    <SocialMedia />
  </section>

  <nav class="footer__nav">
    <a class="link" href="/festival/">Festivalen</a>
    <a class="link" href="/om-oss/">Om oss</a>
    <a class="link" href="/kontakt/">Kontakt</a>
  </nav>

  <BuyButton>Köp biljetter</BuyButton>
</footer>
<div class="watermark">
  <a href="https://cecilialjungquist.github.io/min-portfolio/" target="_blank" rel="noopener noreferrer">Producerad av Cecilia Ljungquist 2024</a><br />Innehåll av Klanglandet {currentYear}
</div>

<style>
  .footer {
    display: flex;
    padding: 6rem 2rem 4rem 2rem;
    justify-content: space-around;
    align-items: center;
    gap: 2rem;
    flex-wrap: wrap;
  }

  .footer__section h2 {
    text-transform: uppercase;
    margin-bottom: 1rem;
  }

  .footer__nav {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    justify-content: center;
    flex-wrap: wrap;
    gap: 1rem;
    max-height: 6.5rem;
  }

  .footer__nav a {
    margin: 0 1rem;
  }

  .watermark {
    position: absolute;
    padding-bottom: 1rem;
    right: 1rem;
    font-size: .8rem;
    opacity: .3;
    font-style: italic;
    text-align: right;
  }

  .watermark:hover {
    opacity: 1;
  }

  @media screen and (max-width: 1024px) {
    .footer {
      text-align: center;
    }

    .footer__nav {
      max-height: none;
      align-items: center;
    }

    .footer :global(.social-media) {
      justify-content: center;
    }
  }
</style>
