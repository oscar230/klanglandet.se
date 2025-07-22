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
                            <h2>Åldersgränser</h2>
                            <p>Festivalen är öppen för barn under 18 år mellan 10:00 och 18:00, i sällskap av vuxen med giltlig biljett.</p>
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
                                17:30-19:00 SCHVLLE (Progressive house)
                                <br />
                                19:00-21:00 Elcay (Jungle)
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
                            <h2>Aktiviteter</h2>
                            <h3>Graffiti fredag 16:00-17:00 och lördag 13:30-15:00</h3>
                            <p>
                                Först ut att presenteras är vår egen graffitiworkshop där du får prova att måla med sprayfärg på vägg. Här i Värmland är vi lyckligt lottade med en stark och levande undergroundkultur där graffiti länge varit en självklar del.
                                <br />
                                Under festivalen finns flera av regionens mest talangfulla konstnärer på plats. Du kommer kunna se dem skapa egna verk och samtidigt få tips och vägledning när du själv provar på att uttrycka din kreativitet.
                            </p>
                            <h3>Dans lördag 11:00 - 11:30</h3>
                            <p>
                                Vi är glada att presentera Dagra Collective. Ana och Sanna som varit med och byggt upp kollektivet, kommer att leda oss genom ett danspass med fokus på kropp, rörelse och närvaro.
                                <br />
                                De har jobbat ihop länge och har en stark känsla för att skapa rum där man kan utforska, släppa prestation och hitta något eget i rörelsen. Det handlar inte om att kunna något i förväg, utan om att komma som man är och vara med i det som händer.
                                <br />
                                Workshopen är öppen för alla, oavsett om du har dansat mycket eller aldrig testat innan.
                            </p>
                            <h3>Circus & akrobatik lördag 15:00-17:00</h3>
                            <p>
                                Ni kanske minns Patrik från förra året, jonglerandes vid stranden i eftermiddagssolen. Närvarande, avslappnad och ständigt i rörelse. Han arbetar med kropp och föremål i samspel. Ibland följer han en rytm, ibland låter han formen uppstå där och då. Stort eller smått, snabbt eller långsamt – allt blir en del av flödet. I år bjuder han in till en öppen workshop på lördagen. Kom och var med. Prova att kasta, snurra, balansera. Utforska rörelse, hitta ett tempo eller bara följ med i leken. Välkomna!
                            </p>
                            <h3>Örtvandring lördag 13:00</h3>
                            <p>
                                Under lördagen finns möjligheten att följa med Tekla och Lucia på en lugn vandring genom naturen runt festivalområdet i Östanås – ett landskap känt för sin artrika biotop och sina vilda växter. Du får lära dig om örter och växter som länge använts i vardag, tradition och läkekonst, och vad de kan berätta för oss idag. Tempot är stilla, med tid att stanna, känna, dofta och ställa frågor längs vägen.
                                <br />
                                Under festivalen kommer du även att kunna besöka dem i sitt lilla krypin – en rofylld plats där du kan slå dig ner för en kopp örtte eller få en tarotläsning i lugn och trygghet.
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