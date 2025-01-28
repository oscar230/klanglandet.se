import { useState } from "react";
import Curve from "../../components/Curve";
import FadeInAnimationWrapper from "../../components/FadeInAnimationWrapper";
import Header from "../../components/Header";
import './WorkShops.css';
import Modal from "../../components/Modal";
import BuyButton from "../../components/BuyButton";
import { Link } from "react-router-dom";

function WorkShops() {
    const [activeCardIndex, setActiveCardIndex] = useState(null);
    const workShops = getWorkShops();

    function handleOnClick(id) {
        setActiveCardIndex(id);
    }

    return (
        <>
            <div className="work-shops-page">
                <Header />
                <FadeInAnimationWrapper>
                    <div className="work-shops-page__work-shops">
                        <h1>Workshops för festivalbesökare</h1>
                        {
                            workShops.length > 0 ?
                                workShops && workShops.map(workShop => {
                                    return (
                                        <article
                                            className={`work-shops__work-shop ${activeCardIndex === workShop.id ? 'is-active' : ''}`}
                                            key={workShop.id}
                                            onClick={() => handleOnClick(workShop.id)}
                                        >
                                            <h3 className="link">{workShop.name}</h3>
                                        </article>
                                    );
                                })
                                :
                                <p></p>
                        }
                    </div>
                    <div className="work-shops-page__work-shops">
                        <h1>Öppen workshop för allmänheten</h1>
                        <p>Välkomna till vår öpnna workshop den 20 juli mellan 11:00-15:00 i Östanås!</p>
                        <p>Alla, både medlemmar i föreningen och utomstående besökare, är välkomna att delta helt utan kostnad. Deltagarna kommer att erbjudas en mängd olika konstnärliga material att arbeta med, inklusive målarfärger, penslar, papper, lera och mycket mer. Det kommer även finnas olika typer av underlag att måla på, såsom trä, målardukar och papper, vilket möjliggör olika skapandeuttryck.</p>
                        <p>Våra erfarna workshopledare kommer att finnas på plats för att erbjuda vägledning och inspiration. De kommer att stötta och uppmuntra er att utforska platsen för att hämta inspiration innan ni sätter er ned för att skapa era verk.</p>
                        <br />
                        <p>Som en extra höjdpunkt inkluderar vår workshop även en spännande DJ-workshop. Deltagarna får chansen att inte bara lyssna på livemusik utan också lära sig konsten att mixa musik själva. Detta ger en interaktiv och lärorik upplevelse där ni kan utforska olika aspekter av kreativitet, både visuellt och auditivt. Under DJ-workshopen kommer erfarna DJs att vara på plats för att visa och lära ut grundläggande tekniker för att mixa musik. Ni får prova på att använda mixningsutrustning och utforska hur man skapar sömlösa övergångar mellan låtar. Detta är en fantastisk möjlighet för alla som är intresserade av musikproduktion eller bara vill ha kul med musikens magi.</p>
                        <br />
                        <p>För de som känner sig hungriga under dagen kommer det att finnas möjlighet att köpa pizza från Kirill, en pizzabagare från Ukraina. Intäkterna från försäljningen kommer att gå till återuppbyggnad och hjälpinsatser i Ukraina.</p>
                        <p>Vi ser fram emot att se er alla där och dela denna kreativa och inspirerande dag med er!</p>
                        <br />
                        <p>Den öppna workshoppen finansieras med kulturbidrag från <a href="https://karlstad.se">Karlstads Kommun</a>.</p>
                        <br />
                        <img src="/workshops/karlstad2.png" alt="Karlstads Kommuns logotyp" className="ksd-logo" />
                    </div>
                    {/* <div className="work-shops-page__work-shops">
                        <h1>Vill du vara med och bidra?</h1>
                        <p>Som funktionär hjälper du oss i crew att göra festivalen till en fantasisk plats, kreativa ideer formar Klanglandet och om du kan bidra så är du varmt välkommen.</p>
                        <div className="work-shops-page__button">
                            <Link className="link" to={'/funktionar'}>Bli funktionär</Link>
                        </div>
                    </div> */}

                </FadeInAnimationWrapper>
                <Curve color={'blue'} />
                <Curve color={'pink'} />
            </div>
            {
                activeCardIndex && workShops && (
                    <Modal details={workShops[activeCardIndex - 1]} setActiveCardIndex={setActiveCardIndex} />
                )
            }
        </>
    );
}

function getWorkShops() {

    const workShops = [
        {
            name: 'Guidad skogsmeditation',
            desc: 'I allt tjo och tjim kan det behövas en lugn stund för att återhämta sig. Elise tar med er i en guidad skogsmeditation med närvarade beröring. Här låter vi kroppen och sinnet smälta ner i jorden och får tid till att bara andas en stund.',
            imgUrl: '/workshops/guidad-meditation.png',
        },
        {
            name: 'Rörelse och dans med DAGRA Collective',
            desc: 'Anastra & Sanna - DAGRA Collective. Kommer bjuda in till rörelseworkshop på Lördag 20/7 12.00 tillsammans med DJ Tinkerbell. Dansworkshopen fokuserar på improvisationsverktyg, inspiration från DJn och att skapa rörelsevärldar tillsammans. Alla är välkomna och inga som helst förkunskaper krävs. Sätt på dig nåt du kan svettas och röra dig i. Ana Strandberg & Sanna Norbäck Welin. Danskonstnärer och frilansare med fötterna i streetdancescenens bredd och gränser. Både är del av konst- och kulturkollektivet DAGRA Collective och verkar som dansare, koreografer, pedagoger och projektledare. Baserade i Stockholm (Ana) & Karlstad (Sanna) med dansfokus i riktningen Hip Hop, Housedance, Popping, Improvisation & samtida dans. Ana & Sanna har under senare år skapat egna verk som ”SLÄPP”, ”Charader x Riktigheten”, ”BUBBLES” och ”Speak Silent Loud”. De är även projektledare för Karlstads nya kulturplats ”Duvdungen” - ett ålderslöst space med fokus på subkultur och sociala möten, och snart aktuella med sommar & höst-pop-upen ”DAGRA x Kvarteret Almen”. Kom med på en pumpig närvaroresa i det fysiska, audiella och drömmiga så går vi och badar sen! ',
            imgUrl: '/workshops/dance.png',
        },
        {
            name: 'DJ-skola',
            desc: 'Är du intresserad av att bli DJ och skapa dina egna mixar? Då är Nayans workshop perfekt för dig! Här får deltagarna chansen att förverkliga sina DJ-drömmar i en inspirerande och energifylld miljö. I workshopen kommer deltagarna att lära sig grunderna i DJ-teknik och uppleva glädjen i att mixa musik i sommarsolen. Workshopen är inte bara lärorik utan också en rolig och social upplevelse där deltagarna kan veva med armarna och dansa loss tillsammans. Oavsett om du är nybörjare eller har viss erfarenhet, kommer Nayans workshop att hjälpa dig att ta ditt DJ-kunnande till nästa nivå. Missa inte chansen att bli en del av detta spännande äventyr och vi ses där!',
            imgUrl: '/workshops/dj.png'
        },
        {
            name: 'Morgonyoga',
            desc: 'Börja dagen på bästa sätt med Morgonyoga med Karolina! Vi låter vårt medvetande vara stilla och tankar och sinnets växlingar upphöra. Vi blir ett med alla delar av oss själva och samtidigt ett med vår omgivning. Välkomna solen och låt energin från vår jord fånga dig med yogans rörelser.',
            imgUrl: '/workshops/morgonyoga.png'
        },
        {
            name: 'Konst för allmänheten',
            desc: 'Alla, både medlemmar i föreningen och utomstående besökare, är välkomna att delta helt utan kostnad. Läs mer längre ner på workshopsidan.',
            imgUrl: '/workshops/paint.png'
        }
    ];

    // Add id based on index and return
    return workShops.map((workShop, index) => ({
        id: index + 1,
        ...workShop
    }));
}

export default WorkShops;