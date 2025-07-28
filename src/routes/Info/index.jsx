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
                        </div>
                        <div>
                            <h1>Stort tack!</h1>
                            <p>Festivalen för 2025 är avslutad, vi ifrån crew vill med hela våra hjärtan tacka er besökare för ännu en fanstistisk upplaga av Klanglandet.</p>
                            <p>Vi vill också rikta ett speciellt tack till våra funktionärer, artister, markägare, matvagnar, ljustekniker och arrangörer av workshops, som alla har gjort sitt absolut bästa med att skapa vad vi precis har upplevt.</p>
                            <br />
                            <p>Tillsammans gjorde vi något stort, en festival av kärlek och omtanke som vi aldrig glömmer.</p>
                            <p>Ha en fortsatt fin sommar.</p>
                        </div>
                        <div>
                            <h2>Spelschema</h2>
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
                            <h3>Graffiti lördag 13:30-15:00</h3>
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
                    </section>
                </FadeInAnimationWrapper>
                <Curve color={'blue'} />
                <Curve color={'pink'} />
            </div>
        </>
    );
}

export default Info;