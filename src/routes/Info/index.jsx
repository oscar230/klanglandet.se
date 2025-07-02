import './Info.css';
import Curve from "../../components/Curve";
import FadeInAnimationWrapper from "../../components/FadeInAnimationWrapper";
import Header from "../../components/Header";

function Info() {
    return (
        <>
            <div className="info-page">
                <Header />
                <FadeInAnimationWrapper>
                    <section className="info-page__content" >
                        <div>
                            <h1>Information till besökare</h1>
                            <p className="subtitle">Klanglandet Festival 2025</p>
                            <p>
                                Varmt välkommen till Klanglandet, på denna hittar du information om hur du hittar på festivalområdet, schema över aktiviteter och artister, regler, bra tips och säkerhetsinformation, detta riktar sig till dig som redan har köpt en biljett och är på plats på festivalen. Om du inte ännu har köpt en biljett så rekommenderar vi dig att läsa <a href="/festival" className='link-inline'>denna sida</a>.
                            </p>
                            <p>
                                Om det är något du undrar som inte står på den här sidan, eller om du bara vill säga hej, fråga oss i personalen, vi har orangea armbindlar på oss.
                            </p>
                        </div>
                        <div>
                            <h2>Säkerhetsinformation</h2>
                            <p>
                                Studera kartan. Notera speciellt platserna för brandsläckare och första hjälpen-kit.
                            </p>
                            <p>
                                Om du behöver hjälp, leta upp personalen som identifieras med våra orangea armbindlar. Om behovet av hjälp är akut <b>ring nödnumret 112</b>. Notera att tröjorna med texten "Klanglandet" säljs som merch och att de som bär dessa nödvändigtvis inte behöver vara personal.
                            </p>
                            <p>
                                Trygghetspersonal som tillhör Klanglandet patrullerar området under festivalens aktiva timmar, vi kollar till campingen, scenerna och festivalens kringområde. På nattetid går vi i par med ficklampor och komradio. Även denna personal identifieras med orangea armbindlar.
                            </p>
                            <p>
                                Kom ihåg att äta och dricka ordentligt. 
                            </p>
                        </div>
                        <div>
                            <h2>Karta</h2>
                            <p>
                                aaaaaaaaaaaaaa
                            </p>
                        </div>
                        <div className='info-page__content__poster info-page__content__poster__clickable'>
                            <a href="/images/map.png" target="_blank">
                                <img src="/images/map.png" alt="En karta över Klanglandet" />
                            </a>
                        </div>
                        <div>
                            <h2>Spelschema</h2>
                            <p>
                                Vid 21:00 båda kvällarna så byter vi plats från solscenen vid stranden till månscenen vid fabriken. Om du vill veta mer om artisterna, <a href="/festival" className='link-inline'>gå till festivalsidan</a> och klicka dig fram bland artisterna.
                            </p>
                            <h3>Fredag</h3>
                            <p>
                                13:00-14:30 E012 (Progressive Techno)
                                <br />
                                14:30-16:00 DJ Diskmachine (Chiptune Breaks)
                                <br />
                                16:00-17:30 Re-Lo (Psytrance)
                                <br />
                                17:30-19:00 SCHVLLE (House & techno)
                                <br />
                                19:00-21:00 Bimse Fett (Jungle)
                                <br />
                                21:00-23:00 Psykoterapi (Techno)
                                <br />
                                23:00-01:00 Christian Séance (Tech House) 
                                <br />
                                01:00-03:00	Asea B2B Meers (DnB)
                                <br />
                                03:00-05:00 Kvant & Mayk B2B (Darkpsy & Forest)
                            </p>
                            <h3>Lördag</h3>
                            <p>
                                12:00-13:30 Lymmelaktig (Dub Techno)
                                <br />
                                13:30-15:30 Ambient Universe (Ambient)
                                <br />
                                15:30-17:00 J. Nordström (UK Garage)
                                <br />
                                17:00-19:00 Fia Fomo (House)
                                <br />
                                19:00-21:00 Victor & Albin (House)
                                <br />
                                21:00-23:00 Marble (UK Garage)
                                <br />
                                23:00-01:00 Jessie Granqvist (Techno)
                                <br />
                                01:00-03:00	Red Eye Jedi (Psytrance)
                                <br />
                                03:00-05:00 Aranea (Techno)
                            </p>
                            <h2>Aktivitetsschema</h2>
                            <h3>Fredag</h3>
                            <p>
                                10:00-11:00 Test Testsson
                            </p>
                            <h3>Lördag</h3>
                            <p>
                                12:00-13:00 Test testsson
                            </p>
                        </div>
                        <div>
                            <h2>Alkohol</h2>
                            <p>
                                Det finns ingen försäljning av alkohol på festivalen, du får ta med dig egen om du vill.
                            </p>
                            <h2>Förbud mot glasflaskor</h2>
                            <p>
                                Vi tillåter inte glasflaskor på festivalen. Häll över din dryck från glasflaskor till en annan förpackning. Tänk på våra fötter, många besökare gillar att gå barfota för en extra naturnära känsla.
                            </p>
                            <h2>Fimpar</h2>
                            <p>
                                Det finns askkoppar på området, använd dessa. På månscenen dansar vi på hö, tänk på brandrisken när du röker och dansar.
                            </p>
                        </div>
                        <div>
                            <h2>Tillgänglighet</h2>
                            <p>
                                Vi gör vårt bästa för att alla ska känna sig välkomna och inkluderade under festivalen. Festivalområdet är dock naturnära och delvis slitet, vilket innebär att vissa delar kan vara svårframkomliga för rullstolsburna. Vi hjälper dig mer än gärna, vänligen kontakta oss på plats eller <a href="/kontakt" className='link-inline'>i förväg</a> om du undrar något, eller om du behöver några specifika anpassningar.
                            </p>
                        </div>
                    </section>
                </FadeInAnimationWrapper>
                <Curve color={'blue'} />
                <Curve color={'pink'} />
            </div>
        </>
    );
}

export default Info;