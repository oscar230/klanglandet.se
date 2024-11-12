import { Link } from "react-router-dom";
import BuyButton from "../../components/BuyButton";
import Curve from "../../components/Curve";
import FadeInAnimationWrapper from "../../components/FadeInAnimationWrapper";
import Header from "../../components/Header";
import './TheFestival2024.css';

function TheFestival2024() {
    return (
        <div className="the-festival-page">
            <Header />
            <FadeInAnimationWrapper>
                <section className="the-festival-page__content" >
                    <div>
                        <h1>Festivalen</h1>
                        <p className="subtitle">Festivalen för 2024 hölls 19-21 juli i <a className="subtitle" href="#location">Östanås, Värmland</a>, tack till alla som kom! Tillsammans skapade vi vackra minnen och fina stunder.</p>
                        <nav>
                            <Link className="link" to={'/karta'}>Festivalkarta</Link>
                        </nav>
                        <br />
                        <nav>
                            <Link className="link" to={'/om-oss'}>Om oss</Link>
                            <Link className="link" to={'/lineup'}>Lineup</Link>
                            <Link className="link" to={'/workshops'}>Workshops</Link>
                            {/* <Link className="link" to={'/funktionar'}>Bli funktionär</Link> */}
                            <Link className="link" to={'/kontakt'}>Kontakt</Link>
                        </nav>
                    </div>

                    <div className="the-festival-page__content__posters">
                        <div className="the-festival-page__content__poster">
                            <a href="/poster-lineup.png" target="_blank">
                                <img src="/poster-lineup.png" alt="Poster of artist lineup" />
                            </a>
                        </div>
                        <div className="the-festival-page__content__poster">
                            <a href="/poster-workshops.png" target="_blank">
                                <img src="/poster-workshops.png" alt="Poster of workshop lineup" />
                            </a>
                        </div>
                    </div>

                    <div>
                        <p>
                            Välkommen till Klanglandet – en elektronisk musikfestival där ljud och rytm förenas i en unik upplevelse. Här, där den fantastiska naturen samspelar med pulserande fest i industrilokaler, utforskar vi elektroniska toner och melodier. Låt dig svepas med av kraften i musiken och upplev en värld där varje ljud bär på sin egen unika känsla.
                        </p>
                        <p>
                            Vi är stolta över att presentera den allra första upplagan av vår festival, där vi bjuder in er att uppleva allt det bästa som vår idyll har att erbjuda: livlig elektronisk musik, glädjefyllda möten och en fantastisk miljö. Här kommer vi att dansa under stjärnorna, bada i glittrande vatten och skapa minnen som kommer att stanna i våra minnen i en lång tid framöver.
                        </p>

                        <p>
                            Festivalen kommer att bjuda på flera scener med en mångfald av elektronisk musik som utforskar olika genrer, vilket kommer hålla oss dansande hela dagarna och fram till gryning, både under den öppna himlen i den underbara naturen och inomhus i en industriell spännande och unik miljö. Dessutom kommer det finnas ett utbud av aktiviteter och workshops under dagtid, där ni kommer ha möjlighet att utforska er kreativa sida och skapa magi.
                        </p>

                        <p>
                            Och låt oss inte glömma den förtrollande skogen som omger vår campingplats, med sin egen strand och badplats. Här kan ni njuta av naturens skönhet, och varför inte ta ett uppfriskande dopp? För matälskare kommer vi att erbjuda flera alternativ på plats, så att ni kan njuta av goda måltider och läckra smaker under er vistelse hos oss.
                        </p>
                    </div>
                    {/* <BuyButton>Köp biljetter</BuyButton> */}
                    <div>
                        <h2>Lineup</h2>
                        <p>
                            Upptäck DJs som kommer att hålla dig dansande genom festivalen. Vi släpper kontinuerligt nya namn, så håll ögonen öppna för den senaste lineupen!
                        </p>
                        <p>
                            <Link to={'/lineup'} className="link" >Gå till lineup</Link>
                        </p>
                    </div>
                    <div>
                        <h2>Workshops</h2>
                        <p>
                            Utöver DJs och dans erbjuder Klanglandet olika workshops. Det finns något för alla att njuta av och lära sig av under festivalen!
                        </p>
                        <p>
                            <Link to={'/workshops'} className="link">Läs mer här</Link>
                        </p>
                    </div>
                    <div>
                        <h2 id="location">Platsen</h2>
                        <p>
                            Klanglandet festival håller till vid Östanås, Molkom i Värmland. Du hittar till oss här:
                        </p>
                        <Link className="link" to={'https://maps.app.goo.gl/yjDK5UMGWBZcMrZ46'}>Google Maps-karta till ÖSTANÅS 615</Link>
                    </div>
                    <div>
                        <h2>Transport</h2>
                        <p>
                            Ta gärna <a href="https://www.varmlandstrafik.se/varmlandstrafik" target="_blank">buss 300</a> med Värmlandstrafik till Östanås hållplats. Om ni tar bilen, samåk och samordna era turer.
                        </p>
                        <p>
                            Om ni går av bussen vid hållplats Östanås, gå väster ut genom skogen istället för att gå längs länsväg 240 som kan vara tungt trafikerad, för din säkerhet. Se länk nedan för gångväg från busshållplatsen till festivalen.
                        </p>
                        <Link className="link" to={'https://maps.app.goo.gl/GRprpcrrrJYbSXFQ9'}>Google Maps-karta gångväg från busshållplats</Link>
                    </div>
                    <div>
                        <p>
                            Välkomna till Klanglandet, där magin i musiken möter skönheten i naturen och där varje ögonblick blir till en oförglömlig upplevelse. Vi ser fram emot att dela denna fantastiska resa med er!
                        </p>
                    </div>
                    <div>
                        <p>
                            Inga återköp på köpta biljetter!
                        </p>
                    </div>
                </section>
            </FadeInAnimationWrapper>
            <Curve color={'blue'} />
            <Curve color={'pink'} />
        </div>
    );
}

export default TheFestival2024;