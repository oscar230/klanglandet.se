<script>
  import FadeIn from '$lib/components/FadeIn.svelte';
  import Header from '$lib/components/Header.svelte';
</script>

<div class="konstbrigaden-page">
  <Header />
  <FadeIn>
    <section class="konstbrigaden-page__content">
      <div>
        <img class="konstbrigaden-page__content__logo" src="/images/konstbrigaden/logo.svg" alt="Konstbrigadens abstrakta logotyp utan text" width="5px" />
        <h1>KONSTBRIGADEN</h1>
        <p class="subtitle">Konstbrigaden är ett konstnärskollektiv inom Klanglandets kulturförening som
arrangerar utställningar, konstnärsresidens och konstmarknader i Sverige.</p>
      </div>
      <div>
        <h2>Grupputställning Juli 25, Östanås Värmland</h2>
        <p><b>TAG. TIER. TAKEOVER.</b></p>
        <p>Fri entré 11:00-16:00</p>
        <p>Adress: Östanås 610, 655 98 Molkom <a href="https://maps.app.goo.gl/PMfaNqd94QF1vhwS9" aria-label="Länk till Google Maps" class="link-inline">(Google Maps)</a></p>
      </div>
      <div class="konstbrigaden-page__content__poster">
        <enhanced:img src="$lib/images/konstbrigaden/poster.png" sizes="(max-width: 1024px) 90vw, min(50vw, 40rem)" alt="" />
      </div>
      <div>
        <h2>TAG. TIER. TAKEOVER.</h2>
        <p>Konstnärer: Cookin Crystlz, Ester Aurora, Foting, H. Thåg, Pernie Paints</p>
        <p>DJ: Joel Nordström</p>
      </div>
      <div>
        <h3>TAG.</h3>
        <p>Impulsen av den första linjen, det första ordet, ett namn skrivet om och om igen, snabbt, direkt på ytan.</p>
        <p>Linjer som dras utan att rättas, beslut och handling sammanfaller. Det handlar inte alltid om att förfina, utan om att sätta ett spår.</p>
        <p>Det rör sig mellan kontroll och instinkt. Mellan att synas och att riskera att tas bort. Ett sätt att insistera på närvaro – här, nu.</p>
      </div>
      <div>
        <h3>TIER.</h3>
        <p>Nivåerna mellan det som lyfts fram och det som hålls nere, mellan det accepterade och det avvisade.</p>
        <br />
        <p>Här samexisterar uttryck som sällan ges samma värde. Det råa och det polerade, det spontana och det etablerade. Spår från gatan möter format från institutionen, utan att helt anpassa sig till varandra. Det som vanligtvis placeras i periferin träder in i centrum, gränserna mellan disciplinerna löses upp och omförhandlas i mötet mellan olika sätt att arbeta, se och värdera.</p>
      </div>
      <div>
        <h3>TAKEOVER.</h3>
        <p>Mötet mellan en grupp konstnärer som samlas i Östanås och arbetar sida vid sida under en begränsad tid.</p>
        <p>Utan ett fast ramverk växer utställningen fram genom handlingar, förflyttningar och gensvar. Rummet förändras i takt med processen. Ytor tas i anspråk, lämnas, återanvänds. Uttryck kolliderar och flätas samman.</p>
        <p>Ett tillfälligt landskap där plats, människor och material binds samman i en gemensam rörelse.</p>
      </div>
      <div>
        <h2>Om Konstbrigaden</h2>
        <p>Konstbrigaden är ett konstnärskollektiv grundat 2026 och kureras av Alice Ekelöf och Olof Kolthoff Guldbrandsson inom Klanglandets kulturförening</p>
      </div>
      <div class="konstbrigaden-page__content__poster">
        <enhanced:img src="$lib/images/konstbrigaden/alice-olof.jpg" sizes="(max-width: 1024px) 90vw, min(50vw, 40rem)" alt="" />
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
        <p>Kontakta oss via hej@klanglandet.se</p>
        <div>
          <h3>Alice Ekelöf</h3>
          <enhanced:img src="$lib/images/konstbrigaden/alice.jpg" sizes="(max-width: 1024px) 90vw, min(50vw, 40rem)" alt="" />
          <p>Konstnär och tjänstedesigner by day, kurerar Konstbrigaden by night.</p>
          <p>Konst och kultur är avgörande för en hållbar samhällsutveckling – en plats för nyfikenhet, gemenskap och nya sätt att se världen. Jag vill skapa fler möjligheter för människor att vrida och vända på vår tids utmaningar genom konstnärliga processer.</p>
        </div>
        <div>
          <h3>Olof Kolthoff Guldbrandsson</h3>
          <enhanced:img src="$lib/images/konstbrigaden/olof.jpg" sizes="(max-width: 1024px) 90vw, min(50vw, 40rem)" alt="" />
          <p>Ordförande och grundare i föreningen, med rötter i undergroundkultur och en livslång relation till gatukonst. Jag drivs av att skapa innovativa platser där konst, musik och människor möts på riktigt. Genom kultur vill jag bygga gemenskap, öppna nya perspektiv och ge plats åt uttryck som annars lätt hamnar i marginalen.</p>
        </div>
      </div>
    </section>
  </FadeIn>
</div>

<style>
  .konstbrigaden-page {
    position: relative;
    --bg-black: #ffffff;
    --font-white: #000000;
    --yellow: #D29B77;
    --green: #000000;
    --blue: #000000;
    --pink: #000000;
    background-color: var(--bg-black);
  }

  .konstbrigaden-page h1 {
    text-align: center;
    font-family: var(--font-konstbrigaden);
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
  }

  @media screen and (max-width: 1024px) {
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
