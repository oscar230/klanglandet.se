import { useState } from "react";
import Curve from "../../components/Curve";
import FadeInAnimationWrapper from "../../components/FadeInAnimationWrapper";
import Header from "../../components/Header";
import './Lineup.css';
import Modal from "../../components/Modal";
import BuyButton from "../../components/BuyButton";
import { Link } from "react-router-dom";
import Slideshow from "../../components/Slideshow";

function Lineup() {
    const [activeCardIndex, setActiveCardIndex] = useState(null);
    const artists = getArtists();
    console.log(artists);
    const artistsInSlideshow = artists.filter(artist => artist.imgUrl != null).slice(0, 9);
    console.log(artistsInSlideshow);

    function handleOnClick(id) {
        setActiveCardIndex(id);
    }

    return (
        <>
            <div className="lineup-page">
                <Header />
                <FadeInAnimationWrapper>
                    <h1>Lineup</h1>
                    {
                        artistsInSlideshow.length >= 3 &&
                        <>
                            <p className="subtitle">Senaste släppen</p>
                            <div className="lineup-page__slideshow">
                                <Slideshow
                                    artistsInSlideshow={artistsInSlideshow}
                                    setActiveCardIndex={setActiveCardIndex}
                                    activeCardIndex={activeCardIndex}
                                />
                            </div>
                            <div className="lineup-page__buy-btn-container">
                                <BuyButton>Köp biljett</BuyButton>
                            </div>
                        </>
                    }
                    <div className="lineup-page__artists-section">
                        <h2>Alla artister</h2>
                        <div className="lineup-page__artists">
                            {artists && artists.map(artist => {
                                // console.log('reloads')
                                return (
                                    <article
                                        className={`lineup__artist ${activeCardIndex === artist.id ? 'is-active' : ''}`}
                                        key={artist.id}
                                        onClick={() => handleOnClick(artist.id)}
                                    >
                                        <h3 className="link">{artist.name}</h3>
                                    </article>
                                );
                            })}
                        </div>
                    </div>
                    <div className="lineup__links">
                        <div>
                            <p>Sugen på mer än dans?</p>
                            <Link className="link" to={'/workshops'}>Kolla in våra workshops</Link>
                        </div>
                        <div>
                            <p>Eller vill du kanske vara med att bidra?</p>
                            <Link className="link" to={'/funktionar'}>Bli funktionär</Link>
                        </div>
                        {
                            artistsInSlideshow.length < 3 &&
                            <div className="lineup-page__buy-btn-container">
                                <BuyButton>Köp biljett</BuyButton>
                            </div>
                        }
                    </div>
                </FadeInAnimationWrapper>
                <Curve color={'blue'} />
                <Curve color={'pink'} />
            </div>
            {
                activeCardIndex && artists && (
                    <Modal details={artists[activeCardIndex - 1]} setActiveCardIndex={setActiveCardIndex} />
                )
            }
        </>
    );
}

// Lägg till artister här
// Lägg till bilden i /public mappen och lägg till bildens namn.fil i imgUrl
function getArtists() {
    const artists = [
        {
            name: 'Samir Yosufi',
            desc: 'Samir Yosufi, en framstående DJ, radioproducent och programledare från Stockholm, har varit en ikon inom svensk dansmusik sedan 2012 genom sitt arbete på Sveriges Radio. Han har lett program som "P3 Klubbmix", "Kalejdoskop i P2" och "P3 med Samir Yosufi", och fungerat som en viktig röst för att lyfta fram nya talanger och utforska olika genrer. Just nu är han aktuell med jungleklubben "Mörkrets fasor övervunna" tillsammans med Erik Friman. På Klanglandet kommer Samir att leverera det bästa av techno och house, kanske med en touch av trance. Missa inte detta elektroniska äventyr!',
            imgUrl: '/lineup/samir-yosufi.png',
        },
        {
            name: 'Fred White',
            desc: 'I have been a DJ since the early 90-ties. I have seen a lot and experienced powerful things through the years. Styles, cultures and music come and goes, but the feeling and passion for music remains. I still feel the need to control and give people a special journey and experience with timeless music. The feeling is constant and will never fade away because of the love to music. I also produce own music. Slow dark cinematic techno with pushing rhythms. I release most of the tracks on my own label Drevkollektivet since 2009. The search for the perfect party and dance floor is still on!',
        },
        {
            name: 'Stockholm Steppers',
            desc: 'De hämtar majoriteten av sin inspiration från den brittiska undergroundscenen och bjuder på en bred selection av UK Garage, Dubstep, Jungle och det mesta däremellan. Crewet är nystartat, men grabbarna är långt ifrån nybörjare. De som följer Söön Radio lär känna igen namnen då de har gästat showen individuellt ett antal gånger under åren, men detta blir första chansen för Värmland att uppleva dem live & direct! På Klanglandet kommer de ta oss på en svängig resa genom det brittiska basmusikslandskapet. Snöra på er era bästa dansdojjor, packa pistolfingrarna och hoppa ombord!',
        },
        {
            name: 'HeLa',
            desc: 'Med många års erfarenhet av att spela psykedelisk musik, ger sig HeLa ut på en ny spännande musikalisk resa. Sedan 2018 har hon fördjupat sig i technons hypnotiska sfär. I sina musiksets skapar HeLa ett ljudlandskap som är lika förtrollande som kraftfullt. Hon väver ihop lager av pulserande baser, eteriska syntar och rytmer, vilket skapar en hypnotisk atmosfär som fångar lyssnaren och förför dem till dans.',
            imgUrl: '/lineup/hela.png',
        },
        {
            name: 'Dj Diskmachine',
            imgUrl: '/lineup/dj-diskmachine.png',
        },
        {
            name: 'Stream - Seb',
            desc: 'I över 16 år har Stream kurerat dansgolv både i Sverige och utomlands. Efter några år i Kanada, så kom han hem, och tillsammans med ett gäng andra dansmusiksentusiaster, bestämde dom sig för att ändra på det monotona utbudet av dansgolv som Karlstad hade att erbjuda. Det tog inte lång tid innan Grupp 054 hade etablerat sig som ett starkt alternativ i den värmländska undergroundscenen. I början av 2020 startade han skivbolaget Deepwood Records, som ett sätt att bidra till expensionen av dansmusiken i värmland. Han vet hur man får er att dansa, och han kommer göra det även i sommar.',
            imgUrl: '/lineup/stream.png',
        },
        {
            name: 'Nayan',
            desc: 'Om ni missat honom förr, missa inte Nayan! Aktiv sedan 2013 i England, USA och Sverige, skapar han unika stunder med sin publik. Nayan älskar att gräva efter musik och skapa setlistor. Inför Klanglandet inspireras han av sin mor, hennes goda curry, vin, en sydindisk man som dansar på en strand, boken "Candide" av Voltaire och en hemlig italiensk elektronisk legend. Förvänta er proto-house, acid, Detroit techno, trance och progressiv house. Musik är för bra för att begränsas till bara ett par genrer.',
            imgUrl: '/lineup/nayan.png',
        },
        {
            name: 'LoA',
            desc: 'LoA är en mångfacetterad konstnär som ständigt söker nya sätt att uttrycka sig med. 2007 började hennes dj resa och har sedan dess spelat runt om i Sverige, Europa och Sydamerika. Hennes signum är att balansera olika rytmer och ljudlandskap där hon väver samman Forest och Dark psytrance.',
            imgUrl: '/lineup/loa.png',
        },
        {
            name: 'Evvs',
            desc: 'Vad mer kan man önska sig en solig dag än ett uppiggande Nu Disco set med: Evvs! Det kommer bli en modern twist på 70- och 80- talets glada disco toner för en festlig och energifylld dansstund. Ni kan förvänta er en mix av nostalgiska vibbar och contemporary sound med fokus på att hålla funkiga basgångar och glittrande synthar.',
            imgUrl: '/lineup/evvs.png',
        },
        {
            name: 'Oscar',
            desc: 'Ni kanske har hört Oscars DJ-set på dunkla scener runtom i Karlstad, ni kanske har hört hans brutala techno i Söön Radio. På Klanglandet får ni höra Oscars acid techno och se solens strålar övergå till månens ljus iscensatt på ett pumpande dansgolv!',
            imgUrl: '/lineup/oscar.png',
        },
        {
            name: 'Lymmelaktig',
            desc: 'Lymmelaktig, DJ Airbag eller the Original Rudeboy - kärt barn har många namn. Aktiv inom undergroundkulturen sedan 2008, främst som graffitimålare med avtryck över hela världen. Livet som graffitimålare innebär ofta att vara på mörka, skitiga platser, sällan omtyckt och ofta jagad. Men mitt i allt finns stunder av lycka, känslan av absolut frihet och att vara i nuet. I sitt mixande inspireras han av detta, med allt från rå techno till stenhård garage och flytande dub. Musik som kapslar in mörker och frihet, tillsammans med livsglädje.',
            imgUrl: '/lineup/lymmelaktig.png',
        },
        {
            name: 'Oscar',
            desc: 'Ni kanske har hört Oscars DJ-set på dunkla scener runtom i Karlstad, ni kanske har hört hans brutala techno i Söön Radio. På Klanglandet får ni höra Oscars acid techno och se solens strålar övergå till månens ljus iscensatt på ett pumpande dansgolv!',
            imgUrl: '/lineup/oscar.png',
        },
        {
            name: 'Re-Lo',
            desc: 'Följ med på en omvälvande upplevelse när Re-Lo levererar sina snabba basgångar. Förtrollas, förvirras och förvandlas av psytrance denna magiska kväll. Re-Lo är en bekant gestalt som har skakat löven av trädkronorna med hårda beats runtom i Värmland, nu gör han det igen och den här gången med ännu snabbare takt och knepigare melodier!',
            imgUrl: '/lineup/re-lo.png',
        },
        {
            name: 'Tinkerbell',
            desc: 'Gör dig redo för en magisk upplevelse, för här kommer en scen av ren förtrollning att målas upp av ingen annan än Tinkerbell! Med solen som guld och gräset som en mjuk matta, sanden under dina fötter och vattnet som en spegel, tillsammans med högtalarens pulserande bas, vad mer kan behövas för att skapa ren magi? Tinkerbell kommer att leverera en rytmisk och förförisk mix som kommer att svepa dig bort. Under hennes guidning, tillsammans med Anastra och Sanna från DAGRA Collective, kommer du att dras in i dansens oas där varje BPM kommer att kännas som ett pulsslag i din kropp. ',
            imgUrl: '/lineup/tinkerbell.png',
        },
        {
            name: 'J.Nordström B2B Phatcap',
            desc: 'Musik som blir kul.'
        },
        {
            name: 'Schvlle',
            desc: 'Han är en dynamisk house/techno DJ som kännetecknas av sitt melodiska fokus. Genom sina set skapar han en atmosfär som tar lyssnaren på en resa genom lager av hypnotiska rytmer och emotionella melodier. Hans unika förmåga att balansera energi och känsla gör honom till en uppskattad artist inom den elektroniska musikscenen.',
            imgUrl: '/lineup/schvlle.png'
        },
        {
            name: 'Pinpi Airlines',
            desc: 'Pinpi Airlines kommer bjuda på en blandning av dub, house techno disco you name it.',
            imgUrl: '/lineup/pinpi-airlines.png',
        },
        {
            name: 'Dj Kugg',
            desc: 'Kugg har snackat ihop sig med Samira och kommer fortsätta spela toner avsedda för stranden. Att dansa på stranden kräver: handtrummor, fågelljud, aukustisk-gitar-plock och svävande synthar. Dessa element utgör basfödan för livsnjutare. Med skivbacken välfylld väljer kugg plattor som får kroppen att kräva svalka. Ta med handduken ner till plajan!'
        },
        {
            name: 'Samira Ari',
            desc: 'Samira samlar och spelar alltifrån italodisko och electrofunk till äldre och modern house. Musiken styr och leder oftast in på avkrokar! Till klanglandet har hon med sig strandens musikaliska mästare Balearic och bjuder besökarna och Östanås magnifika natur till både vila och lite vajande strandhäng.'
        },
        {
            name: 'DJ Sunk',
            imgUrl: '/lineup/dj-sunk.png',
        },
        {
            name: 'Sinnesslö'
        },
        {
            name: 'Elvira'
        },
        {
            name: 'Marcus Sjögren'
        },
        {
            name: 'Victor'
        },
        {
            name: 'Kirill'
        },
    ];

    // Add id based on index and return
    const artistsWithIds = artists.map((artist, index) => ({
        id: index + 1,
        ...artist
    }));

    return artistsWithIds;
    // const today = new Date();
    // return artistsWithIds.filter(artist => artist.publishedAt <= today);
}

export default Lineup;