import './Festival.css';
import { Link } from "react-router-dom";
import Curve from "../../components/Curve";
import FadeInAnimationWrapper from "../../components/FadeInAnimationWrapper";
import Header from "../../components/Header";
import BuyButton from '../../components/BuyButton';

const instagramLink = 'https://www.instagram.com/klanglandet/';
const facebookLink = 'https://www.facebook.com/events/1369322564677421';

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
                            <img src="images/poster.jpg" alt="En rosa och grön affish av en blomma, all informativ text i bilden återfinns i brödtexten på denna sida." />
                        </div>
                        <div>
                            <h1>Välkommen till 2026!</h1>
                            <p>I sommar ses vi igen för tredje året i Östanås, strax utanför Molkom. Under två dagar samlas vi för musik, dans, gemenskap och kreativitet – mitt i naturen. För att få släppa taget om vardagen en stund och bara vara här och nu.</p>
                        </div>
                        <BuyButton>Köp biljetter</BuyButton>
                        <div>
                            <h2>Musik</h2>
                            <p>Läs mer om artisterna på <a href={instagramLink} aria-label="Länk till instagram" className='link-inline'>Instagram</a> eller <a href={facebookLink} aria-label="Länk till facebook" className='link-inline'>Facebook</a>.</p>
                            <div className='the-festival-page__content__poster'>
                                <img src="images/lineup.png" alt="En informativ affish med namnen på artister som kommer till årets festival." />
                            </div>
                        </div>
                        <div>
                            <h2>Mat och aktiviteter</h2>
                            <p>På området hittar du även:</p>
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
                            <h2>Lineup</h2>
                            <p>Artiserna släpps inom kort, håll utkik här eller på våra sociala medier.</p>
                        </div>
                        <div>
                            <h2>Workshops</h2>
                            <p>Våra workshops släpps inom kort, håll utkik här eller på våra sociala medier.</p>
                        </div>
                        <div>
                            <h2>Resa</h2>
                            <p><b>Adress:</b> Östanås 610, 655 98 Molkom <a className='link-inline' href="https://maps.app.goo.gl/oGjL9UJhB5HeqxmV8" target="_blank" rel="noopener noreferrer">(Google Maps)</a></p>
                            <p><b>Obs</b>: Om du söker på "Östanås" i Google Maps ger detta <b>fel plats</b>! Denna plats ligger 45 minuter från festivalen, använd istället hela adressen ovan eller vår länk till Google Maps.</p>
                            <p>
                                <ul>
                                    <li>Direkt till Östanås med bil:
                                        <ul>
                                            <li>Ca 3–4 timmar från Stockholm, Oslo eller Göteborg.</li>
                                            <li>6 timmar från Malmö.</li>
                                            <li>Det finns gratis parkering på festivalområdet.</li>
                                        </ul>
                                    </li>
                                    <li>Byte i Karlstad:
                                        <ul>
                                            <li>Tåg till <a className='link-inline' href="https://www.jernhusen.se/hitta-din-station/karlstad-centralstation/" target="_blank" rel="noopener noreferrer">Karlstads Centralstation</a>.</li>
                                            <li>Buss till <a className='link-inline' href="https://www.varmlandstrafik.se/varmlandstrafik/kundservice/kontakta-oss/karlstad-busstation" target="_blank" rel="noopener noreferrer">Karlstad busstation</a>, med exempelvis långfärdsbuss Flixbus och Bus4You.</li>
                                        </ul>
                                    </li>
                                    <li>Från Karlstad till Östanås:
                                        <ul>
                                            <li>Buss 300 till Östanås (vardagar, ca 1 gång i timmen) med <a className='link-inline' href="https://www.varmlandstrafik.se/varmlandstrafik" target="_blank" rel="noopener noreferrer">Värmlandstrafik</a>, så här <a className='link-inline' href="https://www.varmlandstrafik.se/varmlandstrafik/biljetter/sa-koper-du-din-biljett" target="_blank" rel="noopener noreferrer">köper du din biljett</a>.</li>
                                            <li>Hållplatsen heter <i>Östanås, Molkom</i> och ligger precis bredvid festivalen, du kan gå genom skogen på en grusväg. Se dig för när du går över vägen ifall du anländer på hållplatsen i läge B.</li>
                                            <li><b>Obs</b>: Inga avgångar med buss på kvällar eller helger.</li>
                                        </ul>
                                    </li>
                                    <li>Samåkning rekommenderas, håll utkik på våra sociala medier där du hittar en grupp för samåkning.</li>
                                </ul>
                            </p>
                        </div>
                        <div>
                            <h2>Boende & Mat</h2>
                            <p>
                                <ul>
                                    <li>Vanlig camping med tält på festivalområdet</li>
                                    <li>Campingyta för husbil/husvagn finns – <a href="/kontakt" className='link-inline'>kontakta oss</a> innan ankomst</li>
                                    <li>Det finns en lugn campingyta för ostörd sömn</li>
                                    <li>Toaletter finns på området, även handikappsanpassade</li>
                                    <li>Enkla duschar samt bad i sjön</li>
                                    <li>Ett varierat utbud av mat på plats (veganska alternativ finns). Håll koll på våra sociala medier för mer information om mat.</li>
                                    <li>Inomhusboende:
                                        <ul>
                                            <li>Fyrbo B&B</li>
                                            <li>Södra Halla B&B</li>
                                        </ul>
                                    </li>
                                </ul>
                            </p>
                        </div>
                        <div>
                            <h2>Tillgänglighet & Ålder</h2>
                            <p>Området är naturmark och kan vara ojämnt. Handikapptoalett finns.</p>
                            <p>Barn under 18 år är välkomna dagtid från 10:00 till 18:00 tillsammans med vuxet sällskap.</p>
                            <p><a href="/kontakt" className='link-inline'>Kontakta oss</a> om du har frågor.</p>
                        </div>
                        <div>
                            <h2>Natur & Trivsel</h2>
                            <p>Vi vill att Klanglandet ska vara tryggt, öppet och respektfullt för alla besökare, grannar och naturen.</p>
                            <p>Ta hand om varandra, ta hand om platsen, släng skräp rätt, prata med personal om något känns fel.</p>
                            <p>Eldning endast på anvisade platser.</p>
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
                            <img src="images/wide.jpg" alt="En rosa och grön affish av en blomma, all informativ text i bilden återfinns i brödtexten på denna sida." />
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