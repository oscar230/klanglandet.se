import './Festival.css';
import { Link } from "react-router-dom";
import Curve from "../../components/Curve";
import FadeInAnimationWrapper from "../../components/FadeInAnimationWrapper";
import Header from "../../components/Header";
import BuyButton from '../../components/BuyButton';

function TheFestival2024() {
    return (
        <>
            <div className="the-festival-page">
                <Header />
                <FadeInAnimationWrapper>
                    <section className="the-festival-page__content" >
                        <div>
                            <h1>Klanglandet Festival 2026</h1>
                            <p className="subtitle">24-26 Juli i Östanås, Värmland</p>
                            <nav>
                                <Link className="link" to={'/om-oss'}>Om oss</Link>
                                <Link className="link" to={'/kontakt'}>Kontakt</Link>
                            </nav>
                        </div>
                        <div className='the-festival-page__content__poster'>
                            <img src="images/klanglandet2026poster_instagram.jpg" alt="En rosa och grön affish av en blomma, all informativ text i bilden återfinns i brödtexten på denna sida." />
                        </div>
                        <div>
                            <h1>Välkommen till 2026!</h1>
                            <p>Klanglandet är en intim festival där elektronisk dansmusik, natur och gemenskap möts.</p>
                            <p>Under två dagar samlas vi mitt i den värmländska skogen för dans, kreativitet och närvaro – långt bort från vardagens brus.</p>
                        </div>
                        <BuyButton>Köp biljetter</BuyButton>
                        <div>
                            <h2>Musik</h2>
                            <p>Med 22 DJs presenterar vi ett brett spektrum av elektronisk dansmusik, bland annat:</p>
                            <p>
                                <ul>
                                    <li>Psytrance</li>
                                    <li>Techno</li>
                                    <li>House</li>
                                    <li>Drum & Bass</li>
                                    <li>Hardstyle</li>
                                    <li>UK Garage</li>
                                </ul>
                            </p>
                        </div>
                        <div>
                            <h2>Mat och aktiviteter</h2>
                            <p>Här handlar det om mer än musik. På området hittar du även:</p>
                            <p>
                                <ul>
                                    <li>Konst & kreativa installationer</li>
                                    <li>God mat (veganska alternativ finns)</li>
                                    <li>Workshops & aktiviteter</li>
                                    <li>Fantastisk natur</li>
                                    <li>Badstrand vid sjön</li>
                                    <li>Gemenskap, nya möten & skratt</li>
                                </ul>
                            </p>
                        </div>
                        <div>
                            <h2>Boende</h2>
                            <p>Möjlighet för camping med tält, husbil och husvagn finns på området. Lugnare campingyta finns för dig som vill sova ostört.</p>
                            <p>Toaletter och enkla duschar finns på plats.</p>
                        </div>
                        <div>
                            <h2>Tillgänglighet</h2>
                            <p>Området är naturmark och kan vara ojämnt. Handikapptoalett finns.</p>
                            <p>Barn under 18 år är välkomna dagtid från 10:00 till 18:00 tillsammans med vuxen.</p>
                            <p><a href="/kontakt" className='link-inline'>Kontakta oss</a> om du har frågor.</p>
                        </div>
                        <div>
                            <h2>Värdegrund</h2>
                            <p>Klanglandet bygger på respekt, omtanke och ansvar; för varandra, för platsen och för naturen.</p>
                            <p>Vi skapar festivalen tillsammans.</p>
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
                            <p>
                                <ul>
                                    <li><a className='link-inline' href="https://www.facebook.com/events/1369322564677421" target="_blank" rel="noopener">Facebook-eventet</a></li>
                                    <li><a className='link-inline' href="https://www.instagram.com/klanglandet/" target="_blank" rel="noopener">Instagram</a></li>
                                    <li><a className='link-inline' href="https://billetto.se/e/klanglandet-festival-2026-biljetter-1808122" target="_blank" rel="noopener">Biljetter på Billetto</a></li>
                                    <li><a href="/kontakt" className='link-inline'>Kontakta oss</a></li>
                                </ul>
                            </p>
                        </div>
                        <div className='the-festival-page__content__poster'>
                            <img src="images/klanglandet2026wide.jpg" alt="En rosa och grön affish av en blomma, all informativ text i bilden återfinns i brödtexten på denna sida." />
                        </div>
                    </section>
                </FadeInAnimationWrapper>
                <Curve color={'blue'} />
                <Curve color={'pink'} />
            </div>
        </>
    );
}

export default TheFestival2024;