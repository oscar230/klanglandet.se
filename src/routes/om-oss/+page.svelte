<script>
  import Seo from '$lib/components/Seo.svelte';
  import Curve from '$lib/components/Curve.svelte';
  import Header from '$lib/components/Header.svelte';
  import FadeIn from '$lib/components/FadeIn.svelte';
</script>

<Seo title="Om oss" description="Klanglandet är en ideellt driven kulturplattform och festival i Värmland, där elektronisk musik, konst, dans och kreativa möten står i centrum." path="/om-oss/" />

<div class="about-page">
  <Header />
  <FadeIn>
    <div class="about-page__content">
      <h1>Om Klanglandet</h1>
      <p>Klanglandet är en ideellt driven kulturplattform och festival i Värmland, utan vinstintresse, där elektronisk musik, konst, dans och kreativa möten står i centrum. Vi skapar upplevelser där samtida uttryck möter platsens själ, människorna som verkar här och den kultur som vuxit fram över tid.</p>
      <p>Vår resa började med en enkel idé: att ge utrymme åt konstformer som ofta saknat plats i regionen, och att bygga en öppen, inkluderande miljö där både publik och kreatörer får växa. Sedan starten har Klanglandet utvecklats till en levande mötesplats för musik, konst och gemenskap, med en tydlig lokal förankring och blicken riktad framåt.</p>
      <p>Genom åren har festivalen vuxit organiskt. Från de första arrangemangen till idag har intresset stadigt ökat, med hundratals besökare och ett växande nätverk av medverkande. Samtidigt har vi varit noga med att behålla närheten, tryggheten och fokus på individen. För oss är varje möte viktigt – mellan människor, idéer och uttryck.</p>
      <p>Klanglandet samlar idag deltagare, konstnärer och besökare från hela Sverige, samt från Norge och Danmark. Denna bredd skapar ett levande utbyte av perspektiv och erfarenheter. Vårt huvudsakliga fokus är att stärka den nationella kulturscenen, samtidigt som vi långsiktigt arbetar för att utveckla en hållbar internationell närvaro.</p>
      <p>Vi samarbetar aktivt med lokala föreningar, aktörer och boende i området. Genom dialog och samverkan vill vi värna om den tradition, kultur och kunskap som redan finns, samtidigt som vi skapar utrymme för nya perspektiv och uttryck. På så sätt bygger vi något som är förankrat, respektfullt och långsiktigt hållbart.</p>
      <p>Klanglandet är mer än en festival. Det är en plats för upptäckarglädje, lärande och kreativ utveckling. Under våra arrangemang erbjuder vi konserter, konstinstallationer, öppna vernissager, workshops och aktiviteter för olika åldrar. Vi vill att kultur ska vara något man både kan uppleva och delta i.</p>
      <p>Vår verksamhet vilar på tre grundvärden: gemenskap, kvalitet och ansvar. Som ideell aktör återinvesterar vi eventuella överskott i verksamheten för att utveckla kvalitet, tillgänglighet och långsiktighet. Vi tror på kulturens kraft att förena människor, stärka lokalsamhällen och bidra till en hållbar framtid.</p>
      <p>Vår ambition är att fortsätta utveckla Klanglandet som en trygg, inspirerande och meningsfull mötesplats – där konst, musik och människor får ta plats på sina egna villkor.</p>
      <p>Tillsammans skapar vi Klanglandet.</p>
      <a href="/kontakt/" class="link">Kontakta oss</a>
      <h2 id="alkohol-och-drogpolicy">Alkohol- och drogpolicy</h2>
      <p>Klanglandet är en kulturfestival och inte en krog eller klubb. Det ska råda respekt på området, och den upprätthålls av våra trygghetsvärdar.</p>
      <p>Festivalen har ingen alkoholservering.</p>
      <p>Innehav, bruk och försäljning av narkotika är förbjudet på hela området.</p>
      <p>Hög berusningsgrad accepteras inte, oavsett substans. Den som stör andra eller är en risk för sig själv får tillsägelse, och kan avvisas från festivalen.</p>
      <p>Prata med en trygghetsvärd eller någon annan i personalen om du eller någon annan behöver hjälp.</p>
      <h2>Klanglandet i samarbete med Event Sweden</h2>
      <p>Uthyrning av tält, golv, möbler, staket och sanitet. Mer information på <a href="https://eventswed.se/" target="_blank" rel="noopener noreferrer">eventswed.se</a> eller via telefon på 070-822 02 03.</p>
      <enhanced:img src="$lib/images/sponsors/eventsweden.png" alt="Event Sweden" class="funding" loading="lazy" />
      <h2>Klanglandet i samarbete med Karlstads kommun</h2>
      <enhanced:img src="$lib/images/sponsors/karlstads-kommun/PV_Karlstad_RGB_NEG_72.png" alt="Karlstads kommun" class="funding" loading="lazy" />
    </div>
  </FadeIn>

  <section class="about-page__curves">
    <Curve color="blue" placement="top-right" />
    <Curve color="yellow" />
    <Curve color="green" />
  </section>
</div>

<style>
  .about-page {
    position: relative;
  }

  .about-page :global(.curve--green),
  .about-page :global(.curve--yellow) {
    position: absolute;
    z-index: -1;
    left: -1rem;
    bottom: 0;
    height: auto;
  }

  .about-page :global(.curve--green) {
    max-width: 38%;
  }

  .about-page :global(.curve--yellow) {
    max-width: 48%;
  }

  .about-page__content {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 2rem;
    margin: auto;
    padding-top: 2rem;
    padding-bottom: 12rem;
  }

  @media screen and (max-width: 1024px) {
    .about-page :global(.header) {
      margin-bottom: 3rem;
    }

    .about-page :global(.curve--blue) {
      max-width: 70%;
    }

    .about-page :global(.curve--green) {
      max-width: 65%;
    }

    .about-page :global(.curve--yellow) {
      max-width: 90%;
    }

  }
</style>
