import { Link } from "react-router-dom";
import BuyButton from "../../components/BuyButton";
import FadeInAnimationWrapper from "../../components/FadeInAnimationWrapper";
import Header from "../../components/Header";
import './TheFestival.css';

function TheFestival() {
    return (
        <div className="the-festival-page">
            <Header />
            <FadeInAnimationWrapper>
                <section className="the-festival-page__content" >
                    <div>
                        <h1>Festivalen</h1>
                        <p className="subtitle">Festivalen för 2025 hålls 25-27 juli i <a className="subtitle" href="#location">Östanås, Värmland</a></p>
                        <nav>
                            <Link className="link" to={'/om-oss'}>Om oss</Link>
                            <Link className="link" to={'/kontakt'}>Kontakt</Link>
                        </nav>
                    </div>
                    <div>
                        <BuyButton>köp biljetter</BuyButton>
                    </div>
                    <div>
                        <p>Vi är stolta över att bjuda in till den andra upplagan av Klanglandet Festival – en hyllning till den elektroniska musiken i all dess mångfald.</p>
                        <p>Under två dagar förvandlas den vackra skogsmiljön i Östanås strax utanför Molkom till en vibrerande mötesplats där rytmer, melodier och kreativitet smälter samman för att skapa en upplevelse utöver det vanliga.</p>
                        <p>Med 18 utvalda DJs som representerar den elektroniska musikens breda spektrum väntar en resa genom allt från pulserande psytrance, hypnotisk techno, drömmande ambient och intensiv drum and bass. Här får du även möjlighet att utforska kreativa workshops, ta del av unika konstinstallationer och njuta av mat som passar alla smaker.</p>
                        <p>Mer info hittar du på www.klanglandet.se.</p>
                        <p>Vi erbjuder inte återköp av biljetter. Däremot är biljetterna inte personliga och kan överlåtas vid behov.</p>
                        <p>Välkommen!</p>
                    </div>
                    <a href="https://www.instagram.com/klanglandet/" target="_blank" className="the-festival-page__content__poster">
                        <img src="/festival-2025-poster.jpg" alt="Bild av logotyp och dansande människor för att introducera festivalen 2025, texten säger 2025 25-27 juli." />
                    </a>
                    <div>
                        <BuyButton>köp biljetter</BuyButton>
                    </div>
                </section>
            </FadeInAnimationWrapper>
        </div>
    );
}

export default TheFestival;