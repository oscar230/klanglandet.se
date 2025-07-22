import './Festival.css';
import { Link } from "react-router-dom";
import axios from 'axios';
import BuyButton from "../../components/BuyButton";
import Curve from "../../components/Curve";
import FadeInAnimationWrapper from "../../components/FadeInAnimationWrapper";
import Header from "../../components/Header";
import Modal from "../../components/Modal";
import { useEffect, useState } from "react";

function TheFestival2024() {
    const [artistSlideshowIndex, setArtistSlideshowIndex] = useState(0);
    const [genericSlideshowIndex, setGenericSlideshowIndex] = useState(0);
    const [error, setError] = useState(null);
    const [artists, setArtists] = useState([]);
    const [areAllArtistsReleased, setAreAllArtistsReleased] = useState(false);
    const [workshops, setWorkshops] = useState([]);
    const [areAllWorkshopsReleased, setAreAllWorkshopsReleased] = useState(false);
    const [activeCardIndex, setActiveCardIndex] = useState(null);
    const [genericSlideshowImagePaths, setGenericSlideshowImagePaths] = useState([]);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await axios.get('/festival.json');

                // Artists
                if (Array.isArray(response.data?.artists)) {
                    const parsedArtists = response.data?.artists
                        .filter(x => x.releaseDate && Date.parse(x.releaseDate) <= Date.now())
                        .sort((a, b) => new Date(a.releaseDate) - new Date(b.releaseDate))
                        .map((artist, index) => ({
                            id: index + 1,
                            ...artist
                        }))
                    setArtists(parsedArtists);
                    setAreAllArtistsReleased(response.data?.artists.length == parsedArtists.length);
                    console.log("Total artists: " + response.data?.artists.length + "\nArtists released: " + parsedArtists.length + "\nAre all artists released: " + areAllArtistsReleased);
                } else {
                    throw new Error("Unexpected artist data format");
                }

                // Workshops
                if (Array.isArray(response.data?.workshops)) {
                    const parsedWorkshops = response.data?.workshops
                        .filter(x => x.releaseDate && Date.parse(x.releaseDate) <= Date.now())
                        .sort((a, b) => new Date(a.releaseDate) - new Date(b.releaseDate))
                        .map((workshop, index) => ({
                            id: index + 1000 + 1,
                            ...workshop
                        }))
                    setWorkshops(parsedWorkshops);
                    setAreAllWorkshopsReleased(response.data?.workshops.length == parsedWorkshops.length);
                    console.log("Total workshops: " + response.data?.workshops.length + "\nWorkshops released: " + parsedWorkshops.length + "\nAre all workshops released: " + areAllWorkshopsReleased);
                } else {
                    throw new Error("Unexpected workshop data format");
                }

                // Generic slideshow
                if (Array.isArray(response.data?.genericSlideshowImagePaths)) {
                    const parsedGenericSlideshow = response.data?.genericSlideshowImagePaths
                        .map((path, index) => ({
                            id: index + 1,
                            imgUrl: path
                        }))
                    setGenericSlideshowImagePaths(parsedGenericSlideshow);
                    console.log("Generic slideshow images: " + response.data?.genericSlideshowImagePaths.length);
                } else {
                    throw new Error("Unexpected generic slideshow images data format");
                }
            } catch (error) {
                console.error(error, response.data);
                setError(error);
            }
        };

        fetchData();
    }, []);

    // Artist slideshow timer
    useEffect(() => {
        if (artists.length === 0) return;
    
        const interval = setInterval(() => {
            setArtistSlideshowIndex((prevIndex) => (prevIndex + 1) % artists.length);
        }, 4000);
    
        return () => clearInterval(interval); // Cleanup
    }, [artists.length]);

    // Genereic slideshow timer
    useEffect(() => {
        if (genericSlideshowImagePaths.length === 0) return;
    
        const interval = setInterval(() => {
            setGenericSlideshowIndex((prevIndex) => (prevIndex + 1) % genericSlideshowImagePaths.length);
        }, 4000);
    
        return () => clearInterval(interval); // Cleanup
    }, [genericSlideshowImagePaths.length]);

    function handleOnClick(id) {
        console.log("Clicked id=" + id)
        setActiveCardIndex(id);
    }

    return (
        <>
            <div className="the-festival-page">
                <Header />
                {error && <p className="error-message">{error}</p>}
                <FadeInAnimationWrapper>
                    <section className="the-festival-page__content" >
                        <div>
                            <h1>Festivalen</h1>
                            <p className="subtitle">Festivalen för 2025 äger rum 25-27 juli i <a className="subtitle" href="#location">Östanås, Värmland</a></p>
                            <nav>
                                <Link className="link" to={'/om-oss'}>Om oss</Link>
                                <Link className="link" to={'/kontakt'}>Kontakt</Link>
                            </nav>
                        </div>
                        <div className='the-festival-page__content__poster the-festival-page__content__poster__clickable'>
                        {artists.length > 0 && (
                            <div>
                                <img
                                    src={artists[artistSlideshowIndex].imgUrl}
                                    alt={artists[artistSlideshowIndex].name}
                                    onClick={() => handleOnClick(artists[artistSlideshowIndex].id)}
                                />
                            </div>
                        )}
                        </div>
                        <div>
                            <p>Vi är stolta över att bjuda in till den andra upplagan av Klanglandet Festival – en hyllning till den elektroniska musiken i all dess mångfald.</p>
                            <p>Under två dagar förvandlas den vackra skogsmiljön i Östanås strax utanför Molkom till en vibrerande mötesplats där rytmer, melodier och kreativitet smälter samman för att skapa en upplevelse utöver det vanliga.</p>
                            <p>Med 18 utvalda DJs som representerar den elektroniska musikens breda spektrum väntar en resa genom allt från pulserande psytrance, hypnotisk techno, drömmande ambient och intensiv drum and bass. Här får du även möjlighet att utforska kreativa workshops, ta del av unika konstinstallationer och njuta av mat som passar alla smaker.</p>
                            <p>Vi erbjuder inte återköp av biljetter. Däremot är biljetterna inte personliga och kan överlåtas vid behov.</p>
                            <p>Välkommen!</p>
                        </div>
                        <BuyButton>Köp biljetter</BuyButton>
                        <div>
                            <h2>Lineup</h2>
                            <p>
                                Upptäck DJs som kommer att hålla dig dansande genom festivalen. Vi är stolta över att presentera en lineup som sträcker sig över olika genrer och stilar.
                            </p>
                            {artists.length > 0 && artists.map(artist => (
                                <p
                                    className={`link-inline ${activeCardIndex === artist.id ? 'is-active' : ''}`}
                                    key={artist.name}
                                    onClick={() => handleOnClick(artist.id)}>
                                    {artist.name}
                                </p>
                            ))}
                            {!areAllArtistsReleased && <p className='no-list-text'>Håll koll här, fler artister kommer...</p>}
                        </div>
                        <div>
                            <h2>Workshops</h2>
                            <p>
                                Utöver DJs och dans erbjuder Klanglandet workshops av olika typer och former, här kan du hitta det som passar dig. Träffa nya vänner med dessa intressanta och roliga akitiviter.
                            </p>
                            { workshops.length > 0 && workshops.map(workshop => (
                                <p
                                    className={`link-inline ${activeCardIndex === workshop.id ? 'is-active' : ''}`}
                                    key={workshop.name}
                                    onClick={() => handleOnClick(workshop.id)}>
                                    {workshop.name}
                                </p>
                            ))}
                            {!areAllWorkshopsReleased && <p className='no-list-text'>Håll koll här, fler workshops kommer...</p>}
                        </div>
                        <BuyButton>Köp biljetter</BuyButton>
                        <div>
                            <h2 id="location">Platsen</h2>
                            <p>
                                Klanglandet Festival hålls i natursköna Östanås i Molkom, Värmland, på adressen <a href="https://maps.app.goo.gl/yjDK5UMGWBZcMrZ46" target="_blank" className='link-inline'>ÖSTANÅS 615, 655 98 Molkom</a>. Festivalområdet ligger vackert vid sjön med camping bara fem minuters promenad bort.
                            </p>
                        </div>
                        <div>
                            <h2>Transport</h2>
                            <p>
                                Festivalen är enkel att nå med kollektivtrafik eller bil.
                            </p>
                            <h3>Buss</h3>
                            <p>
                                Ta gärna <a href="https://www.varmlandstrafik.se/varmlandstrafik" target="_blank" className='link-inline'>buss 300</a> med Värmlandstrafik till hållplats <i>Östanås</i> med cirka 1 timmes restid från Karlstad.
                            </p>
                            <p>
                                Säkrast avstigning från bussen är att du går av bussen vid hållplats <i>Östanås</i>, gå västerut genom skogen, istället för att promenera längs <i>länsväg 240</i>. Då lansvägen kan vara tungt trafikerad och farlig. Se <a href="https://maps.app.goo.gl/GRprpcrrrJYbSXFQ9" target="_blank" className='link-inline'>denna karta för gångväg</a> från busshållplatsen mot festivalen.
                            </p>
                            <p>
                                Observera att det inte går några bussar på kvällar eller helger. Anländer du efter 19:00 på fredag eller under helgen rekommenderas samåkning, se rubriken <i>Bil</i> nedan.
                            </p>
                            <h3>Bil</h3>
                            <p>
                                Om ni kör bil, välj gärna att samåka. Samordna med andra festivalbesökare via <a href="https://chat.whatsapp.com/FyrRohqZzIn9c8k9QJgTl0" target="_blank" rel="noopener noreferrer" className='link-inline'>Klanglandets officiella samåkningsgrupp på WhatsApp</a> eller gör ett inlägg på <a href="https://www.facebook.com/events/1098605505351687" target="_blank" rel="noopener noreferrer" className='link-inline'>Klanglandets Facebook-sida</a>.
                            </p>
                            <p>
                                Resan från Stockholm, Oslo eller Göteborg tar ca 3–4 timmar med tåg, buss eller bil. För miljöns skull, välj gärna kollektivtrafik.
                            </p>
                            <h3>Tåg</h3>
                            <p>
                                Ta tåget till <a href="https://www.jernhusen.se/hitta-din-station/karlstad-centralstation/" target="_blank" className='link-inline'>Karlstads Centralstation</a>. Denna station byggs om, men tågtrafiken påverkas inte avsevärt då halva stationen byggs om i taget. Om du har frågor om tillgänglighet under ombyggnationen hör av dig till <a href="https://karlstad.se/karlstad-vaxer/projekt/tag-i-tid/karlstad-c---nya-spar-taglagen-och-perronger" target="_blank" className='link-inline'>Karlstads kommun</a>.
                            </p>
                            <p>
                                Från Karlstads Centralstation tar ni enklast buss till festivalen, se rubriken <i>Buss</i> ovan. Det finns också samåkningsmöjligheter med andra festivalbesökare, se rubriken <i>Bil</i> ovan.
                            </p>
                        </div>
                        <div>
                            <h2>Boende</h2>
                            <h3>Camping</h3>
                            <p> 
                                Campingen ligger vid sjön, endast fem minuter från festivalområdet. Både tält och husbilar är välkomna, och det finns ett vanligt och ett lugnt campingområde. Toaletter finns tillgängliga både på campingområdet och festivalområdet. Enkla duschar erbjuds, och varför inte passa på att bada i sjön?
                            </p>
                            <h3>Alternativ till camping</h3>
                            <p>
                                För dig som föredrar annat boende finns två mysiga B&B inom 10 minuters gångväg. Boka gärna boende i god tid.
                            </p>
                            <ul>
                                <li>Fyrbo B&B</li>
                                <li>Södra Halla B&B</li>
                            </ul>
                        </div>
                        <div>
                            <h2>Tillgänglighet</h2>
                            <p>
                                Vi gör vårt bästa för att alla ska känna sig välkomna och inkluderade under festivalen. Festivalområdet är dock naturnära och delvis slitet, vilket innebär att vissa delar kan vara svårframkomliga för rullstolsburna.
                            </p>
                            <p>
                                <a href="/kontakt" className='link-inline'>Skriv till oss</a> om du undrar något.
                            </p>
                        </div>
                        <div>
                            <h2>Natur & trivselregler</h2>
                            <p>
                                Klanglandet är en gemenskapsdriven festival där vi alla hjälps åt att skapa ett tryggt, respektfullt och inkluderande klimat. Visa hänsyn till varandra, bybor och grannar. Om du ser eller upplever något obehagligt, kontakta gärna festivalpersonalen.
                            </p>
                            <p>
                                Lämna inga spår efter dig! Var rädd om naturen och lämna festivalområdet lika fint eller finare än du fann det. Släng inte skräp på marken eller i sjön. Klanglandet ligger i ett naturskönt område, och alla hjälps åt att hålla det rent. Använd gärna våra återvinningsstationer, papperskorgar och askkoppar.
                            </p>
                            <p>
                                Vi vill minska vår miljöpåverkan så mycket som möjligt, tänk därför på att minimera avfallet redan när du packar. Undvik material som kan vara skört eller skadligt för miljön, exempelvis glasflaskor eller våtservetter.
                            </p>
                        </div>
                        <div>
                            <h2>Mat</h2>
                            <p>
                                Mat med veganska alternativ finns till försäljning av Happy Belly. Frukost, kaffe och fika går att köpa av det lokala bageriet Skorpan. Både Happy Belly och Skorpan är på plats på festivalområdet, ni hittar dem vid stranden bredvid campingen. I anslutning till månscenen hittar ni markägaren Thomas som kommer att servera hamburgare.
                            </p>
                            <h2>Alkohol</h2>
                            <p>
                                Det finns ingen försäljning av alkohol på festivalen, du får ta med dig egen om du vill. Vi tillåter inte glasflaskor, så häll över din dryck från glasflaskor till en annan förpackning.
                            </p>
                        </div>
                        <div>
                            <h2>Information om eldning</h2>
                            <p>
                                Beroende på väderlek kan det råda eldningsförbud. Vi planerar särskilda eldplatser för mysiga kvällsstunder, men vid torra perioder är all form av eldning förbjuden.
                            </p>
                        </div>
                        <div>
                            <h2>Åldersgränser</h2>
                            <p>Festivalen är öppen för barn under 18 år mellan 10:00 och 18:00, i sällskap av vuxen med giltlig biljett.</p>
                        </div>
                        <div>
                            <h2>Öppet för allmänheten på lördag</h2>
                            <p>På lördagen är det fri entré under tiderna 10:00 till 18:00 för alla som vill komma förbi och kika. Efter 18:00 på lördag är det bara personer med festivalarmband över 18 år som får vara kvar. Du är såklart välkommen att köpa en biljett vid 18:00, och då är det fullpris för endagsbiljett som gäller.</p>
                        </div>
                        <div className='the-festival-page__content__poster'>
                        {genericSlideshowImagePaths.length > 0 && (
                            <div>
                                <img
                                    src={genericSlideshowImagePaths[genericSlideshowIndex].imgUrl}
                                    alt="En fin bild som visar hur Klanglandet ser ut, denna bild har ingen kontextuell betydelse och innehåller ingen viktig information."
                                />
                            </div>
                        )}
                        </div>
                        <div>
                            <p>
                                Välkomna till Klanglandet, där magin i musiken möter skönheten i naturen och där varje ögonblick blir till en oförglömlig upplevelse. Vi ser fram emot att dela denna fantastiska resa med er!
                            </p>
                        </div>
                        <BuyButton>Köp biljetter</BuyButton>
                        <div>
                            <p>
                                Inga återköp på köpta biljetter.
                            </p>
                        </div>
                        {/* <h2>Klanglandet i samarbete med Europeiska unionen</h2>
                        <img src="/images/sponsors/eu/EN_FundedbytheEU_RGB_NEG.png" alt="Europeiska unionen" className="funding" /> */}
                        <h2>Klanglandet i samarbete med Karlstads kommun</h2>
                        <img src="/images/sponsors/karlstads-kommun/PV_Karlstad_RGB_NEG_72.png" alt="Karlstads kommun" className="funding" />
                        {/* <h2>Klanglandet i samarbete med Region Värmland</h2>
                        <img src="/images/sponsors/region-varmland/huvudlogotyp-regionvarmland-vit-300.png" alt="Region Värmland" className="funding" /> */}
                        {/* <h2>Klanglandet i samarbete med Prästgårdens Måleri</h2>
                        <img src="/images/sponsors/prastgardens-maleri.png" alt="Prästgårdens Måleri" className="funding" /> */}
                    </section>
                </FadeInAnimationWrapper>
                <Curve color={'blue'} />
                <Curve color={'pink'} />
            </div>
            {
                activeCardIndex && activeCardIndex < 1000 && artists.length > 0 && (
                    <Modal details={artists[activeCardIndex - 1]} setActiveCardIndex={setActiveCardIndex} />
                )
            }
            {
                activeCardIndex && activeCardIndex >= 1000 && workshops.length > 0 && (
                    <Modal details={workshops[activeCardIndex - 1 - 1000]} setActiveCardIndex={setActiveCardIndex} />
                )
            }
        </>
    );
}

export default TheFestival2024;