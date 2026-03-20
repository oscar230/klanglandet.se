import Curve from "../../components/Curve";
import Header from "../../components/Header";
import './About.css';
import FadeInAnimationWrapper from "../../components/FadeInAnimationWrapper";
import { Link } from "react-router-dom";

function About() {

    return (
        <div className="about-page">
            <Header />
            <FadeInAnimationWrapper>
                <div className="about-page__content" >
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
                    <Link to={'/kontakt'} className="link">Kontakta oss</Link>

                    <h2>Klanglandet i samarbete med Event Sweden</h2>
                    <p>Uthyrning av tält, golv, möbler, staket och sanitet. Mer information på <a href="https://eventswed.se/" target="_blank">eventswed.se</a> eller via telefon på 070-822 02 03.</p>
                    <img src="/images/sponsors/eventsweden.png" alt="Event Sweden" className="funding" />
                    {/* <h2>Klanglandet i samarbete med Europeiska unionen</h2>
                    <img src="/images/sponsors/eu/EN_FundedbytheEU_RGB_NEG.png" alt="Europeiska unionen" className="funding" /> */}
                    <h2>Klanglandet i samarbete med Karlstads kommun</h2>
                    <img src="/images/sponsors/karlstads-kommun/PV_Karlstad_RGB_NEG_72.png" alt="Karlstads kommun" className="funding" />
                    {/* <h2>Klanglandet i samarbete med Region Värmland</h2>
                    <img src="/images/sponsors/region-varmland/huvudlogotyp-regionvarmland-vit-300.png" alt="Region Värmland" className="funding" /> */}
                    {/* <h2>Klanglandet i samarbete med Prästgårdens Måleri</h2>
                    <img src="/images/sponsors/prastgardens-maleri.png" alt="Prästgårdens Måleri" className="funding" /> */}
                    {/* <h2>Klanglandet i samarbete med Bolist Olsäter</h2>
                    <img src="/images/sponsors/karlstads-kommun/bolist-olsater.png" alt="Karlstads kommun" className="funding" /> */}
                </div>
            </FadeInAnimationWrapper>

            <section className="about-page__curves">
                <Curve color={'blue'} />
                <Curve color={'yellow'} />
                <Curve color={'green'} />
            </section>
        </div>
    );
}

export default About;