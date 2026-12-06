<script>
  import Seo from '$lib/components/Seo.svelte';
  import Curve from '$lib/components/Curve.svelte';
  import FadeIn from '$lib/components/FadeIn.svelte';
  import Header from '$lib/components/Header.svelte';
  import BuyButton from '$lib/components/BuyButton.svelte';
  import { INSTAGRAM_URL, TICKET_URL } from '$lib/links.js';

  const eventJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Event',
    name: 'Klanglandet Festival 2027',
    startDate: '2027-07-16',
    endDate: '2027-07-18',
    eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
    location: {
      '@type': 'Place',
      name: 'Östanås',
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Östanås 610',
        postalCode: '655 98',
        addressLocality: 'Molkom',
        addressCountry: 'SE',
      },
    },
    organizer: { '@type': 'Organization', name: 'Klanglandet', url: 'https://klanglandet.se/' },
    image: 'https://klanglandet.se/og-image.jpg',
    url: 'https://klanglandet.se/festival/',
  };
</script>

<Seo title="Festivalen" description="Klanglandet Festival 2027, 16-18 juli i Östanås, Värmland. Musik, dans, gemenskap och kreativitet – mitt i naturen." path="/festival/" jsonLd={eventJsonLd} />

<div class="the-festival-page">
  <Header />
  <FadeIn>
    <section class="the-festival-page__content">
      <div>
        <h1>Klanglandet Festival 2027</h1>
        <p class="subtitle">16-18 Juli i Östanås, Värmland</p>
        <nav>
          <a class="link" href="/om-oss/">Om oss</a>
          <a class="link" href="/kontakt/">Kontakt</a>
        </nav>
      </div>
      <div class="the-festival-page__content__poster">
        <enhanced:img
          src="$lib/images/wide.jpg"
          sizes="(max-width: 1024px) 90vw, min(50vw, 40rem)"
          alt="En röd affisch med en vit blomma och texten Klanglandet, 16-18 juli, Östanås, Värmland."
        />
      </div>
      <div>
        <h2 class="the-festival-page__welcome">Välkommen till 2027!</h2>
        <p>I sommar ses vi igen för fjärde året i Östanås, strax utanför Molkom. Under två dagar samlas vi för musik, dans, gemenskap och kreativitet – mitt i naturen. För att få släppa taget om vardagen en stund och bara vara här och nu.</p>
      </div>
      <BuyButton>Köp biljetter</BuyButton>
      <div>
        <h2>Musik & Workshops</h2>
        <p>Artister eller workshops presenteras på <a href={INSTAGRAM_URL} aria-label="Länk till instagram" class="link-inline">Instagram</a>.</p>
      </div>
      <div>
        <h2>Mat och aktiviteter</h2>
        <p>På området hittar du även:</p>
        <ul>
          <li>Konst & kreativa installationer</li>
          <li>God mat (veganska alternativ finns)</li>
          <li>Workshops & aktiviteter</li>
          <li>Fantastisk natur</li>
          <li>Badstrand vid sjön</li>
          <li>Gemenskap, nya möten & skratt</li>
        </ul>
      </div>
      <div>
        <h2>Resa</h2>
        <p><b>Adress:</b> Östanås 610, 655 98 Molkom <a class="link-inline" href="https://maps.app.goo.gl/oGjL9UJhB5HeqxmV8" target="_blank" rel="noopener noreferrer">(Google Maps)</a></p>
        <p><b>Obs</b>: Om du söker på "Östanås" i Google Maps ger detta <b>fel plats</b>! Denna plats ligger 45 minuter från festivalen, använd istället hela adressen ovan eller vår länk till Google Maps.</p>
        <ul>
          <li>Direkt till Östanås med bil:
            <ul>
              <li>Ca 3–4 timmar från Stockholm, Oslo eller Göteborg</li>
              <li>6 timmar från Malmö</li>
              <li>Det finns gratis parkering på festivalområdet</li>
            </ul>
          </li>
          <li>Byte i Karlstad:
            <ul>
              <li>Tåg till <a class="link-inline" href="https://www.jernhusen.se/hitta-din-station/karlstad-centralstation/" target="_blank" rel="noopener noreferrer">Karlstads Centralstation</a></li>
              <li>Buss till <a class="link-inline" href="https://www.varmlandstrafik.se/varmlandstrafik/kundservice/kontakta-oss/karlstad-busstation" target="_blank" rel="noopener noreferrer">Karlstad busstation</a>, med exempelvis långfärdsbuss Flixbus och Bus4You</li>
            </ul>
          </li>
          <li>Från Karlstad till Östanås:
            <ul>
              <li>Buss 300 till Östanås (vardagar, ca 1 gång i timmen) med <a class="link-inline" href="https://www.varmlandstrafik.se/varmlandstrafik" target="_blank" rel="noopener noreferrer">Värmlandstrafik</a>, så här <a class="link-inline" href="https://www.varmlandstrafik.se/varmlandstrafik/biljetter/sa-koper-du-din-biljett" target="_blank" rel="noopener noreferrer">köper du din biljett</a></li>
              <li>Hållplatsen heter <i>Östanås, Molkom</i> och ligger precis bredvid festivalen, du kan gå genom skogen på en grusväg. Se dig för när du går över vägen ifall du anländer på hållplatsen i läge B</li>
              <li><b>Obs</b>: Inga avgångar med buss på kvällar eller helger</li>
            </ul>
          </li>
          <li>Samåkning rekommenderas, håll utkik på våra sociala medier där du hittar en grupp för samåkning</li>
        </ul>
      </div>
      <div>
        <h2>Boende & Mat</h2>
        <ul>
          <li>Vanlig camping med tält på festivalområdet</li>
          <li>Campingyta för husbil/husvagn finns – <a href="/kontakt/" class="link-inline">kontakta oss</a> innan ankomst</li>
          <li>Det finns en lugn campingyta för ostörd sömn</li>
          <li>Toaletter finns på området, även handikappsanpassade</li>
          <li>Enkla duschar samt bad i sjön</li>
          <li>Ett varierat utbud av mat på plats (veganska alternativ finns). Håll koll på våra sociala medier för mer information om mat</li>
          <li>Inomhusboende:
            <ul>
              <li>Fyrbo B&B</li>
              <li>Södra Halla B&B</li>
            </ul>
          </li>
        </ul>
      </div>
      <div>
        <h2>Tillgänglighet & Ålder</h2>
        <p>Området är av naturmark med grusvägar och kan vara ojämnt. Handikapptoalett finns.</p>
        <p>Barn under 18 år är välkomna dagtid från 10:00 till 18:00 tillsammans med vuxet sällskap.</p>
        <p><a href="/kontakt/" class="link-inline">Kontakta oss</a> om du har frågor.</p>
      </div>
      <div>
        <h2>Natur & Trivsel</h2>
        <p>Vi vill att Klanglandet ska vara tryggt, öppet och respektfullt för alla besökare, grannar och naturen.</p>
        <p>Ta hand om varandra, ta hand om platsen, släng skräp rätt, prata med personal om något känns fel.</p>
        <p>Eldning sker endast på anvisade platser.</p>
        <p>Hundar är välkomna om de är kopplade.</p>
      </div>
      <div>
        <h2>Biljetter</h2>
        <p>Ett begränsat antal Early Bird-biljetter släpps till reducerat pris. Därefter gäller ordinarie pris.</p>
        <p>Först till kvarn gäller.</p>
        <p><b>Observera:</b> Vi erbjuder inte återköp av biljetter. Biljetterna är inte personliga och kan överlåtas vid behov.</p>
      </div>
      <BuyButton>Köp biljetter</BuyButton>
      <div>
        <h2>Följ oss & håll dig uppdaterad</h2>
        <p>För senaste information om lineup, workshops, tider och praktiska detaljer:</p>
        <ul>
          <li><a class="link-inline" href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">Instagram</a></li>
          <li><a class="link-inline" href={TICKET_URL} target="_blank" rel="noopener noreferrer">Biljetter på Billetto</a></li>
          <li><a href="/kontakt/" class="link-inline">Kontakta oss</a></li>
        </ul>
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

  .the-festival-page h1,
  .the-festival-page__welcome {
    text-align: center;
  }

  .the-festival-page__content .the-festival-page__welcome {
    font-size: 2.25rem;
    margin-bottom: 0;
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
