import './Festival.css';
import { Link } from "react-router-dom";
import axios from 'axios';
import BuyButton from "../../components/BuyButton";
import Curve from "../../components/Curve";
import FadeInAnimationWrapper from "../../components/FadeInAnimationWrapper";
import Header from "../../components/Header";
import Modal from "../../components/Modal";
import React, { useEffect, useState } from "react";
import Slideshow from "../../components/Slideshow";

function TheFestival2024() {
    const [error, setError] = useState(null);
    const [artists, setArtists] = useState([]);
    const [activeCardIndex, setActiveCardIndex] = useState(null);
    
    useEffect(() => {
        const fetchArtists = async () => {
            try {
                const response = await axios.get('/festival.json');
                const artistsData = response.data?.artists;
                if (Array.isArray(artistsData)) {
                    const artistsWithIds = artistsData
                        .filter(x => x.releaseDate && Date.parse(x.releaseDate) <= Date.now())
                        .map((artist, index) => ({
                            id: index + 1,
                            ...artist
                    }));
                    setArtists(artistsWithIds);
                } else {
                    console.error('Unexpected data format:', response.data);
                    setError('Unexpected data format.');
                }
            } catch (error) {
                console.error('Error fetching artists data:', error);
                setError('Error fetching artists data.');
            }
        };

        fetchArtists();
    }, []);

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
                            <p className="subtitle">Festivalen för 2024 hölls 19-21 juli i <a className="subtitle" href="#location">Östanås, Värmland</a>, tack till alla som kom! Tillsammans skapade vi vackra minnen och fina stunder.</p>
                            <nav>
                                <Link className="link" to={'/om-oss'}>Om oss</Link>
                                <Link className="link" to={'/lineup'}>Lineup</Link>
                                <Link className="link" to={'/workshops'}>Workshops</Link>
                                <Link className="link" to={'/funktionar'}>Bli funktionär</Link>
                                <Link className="link" to={'/kontakt'}>Kontakt</Link>
                            </nav>
                        </div>
                        {
                            artists.length >= 3 &&
                            <>
                                <BuyButton>Köp biljett</BuyButton>
                                <div className="lineup-page__slideshow">
                                    <Slideshow
                                        artistsInSlideshow={artists}
                                        setActiveCardIndex={setActiveCardIndex}
                                        activeCardIndex={activeCardIndex}
                                    />
                                </div>
                            </>
                        }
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
                        <BuyButton>Köp biljetter</BuyButton>
                        <div>
                            <h2>Lineup</h2>
                            <p>
                                Upptäck DJs som kommer att hålla dig dansande genom festivalen. Vi släpper kontinuerligt nya namn, så håll ögonen öppna för den senaste lineupen!
                            </p>
                            {artists.map(artist => (
                                <p
                                    className={`link-inline ${activeCardIndex === artist.id ? 'is-active' : ''}`}
                                    key={artist.name}
                                    onClick={() => handleOnClick(artist.id)}>
                                    {artist.name}
                                </p>
                            ))}
                        </div>
                        <div>
                            <h2>Workshops</h2>
                            <p>
                                Utöver DJs och dans erbjuder Klanglandet olika workshops. Det finns något för alla att njuta av och lära sig av under festivalen! TEST TEST TEST TEST TEST TEST TEST TEST TEST TEST TEST TEST TEST TEST TEST TEST TEST TEST TEST TEST TEST TEST TEST TEST TEST TEST TEST TEST TEST TEST TEST TEST TEST TEST TEST TEST TEST TEST TEST TEST TEST TEST TEST TEST TEST TEST TEST TEST TEST TEST TEST TEST TEST TEST TEST TEST TEST TEST TEST TEST TEST TEST TEST TEST TEST TEST TEST TEST TEST TEST TEST TEST TEST TEST TEST TEST TEST TEST TEST TEST TEST TEST TEST
                            </p>
                        </div>
                        <div>
                            <h2 id="location">Platsen</h2>
                            <p>
                                Klanglandet festival håller till vid Östanås, Molkom i Värmland, närmare bestämt <a href="https://maps.app.goo.gl/yjDK5UMGWBZcMrZ46" target="_blank" className='link-inline'>ÖSTANÅS 615, 655 98 Molkom</a>.
                            </p>
                        </div>
                        <div>
                            <h2>Transport</h2>
                            <h3>Buss</h3>
                            <p>
                                Ta gärna <a href="https://www.varmlandstrafik.se/varmlandstrafik" target="_blank" className='link-inline'>buss 300</a> med Värmlandstrafik till Östanås hållplats. Säkrast är om du går av bussen vid hållplats <i>Östanås</i>, gå väster ut genom skogen istället för att gå längs <i>länsväg 240</i> som kan vara tungt trafikerad och farlig. Se <a href="https://maps.app.goo.gl/GRprpcrrrJYbSXFQ9" target="_blank" className='link-inline'>länk för gångväg</a> från busshållplatsen mot festivalen.
                            </p>
                            <h3>Bil</h3>
                            <p>
                                Om ni tar bilen, samåk gärna och samordna era turer med andra underbara festivalbesökare. Ni får gärna leta efter resekamrater genom att göra ett inlägg på Klanglandets Facebook-sida.
                            </p>
                            <h3>Tåg</h3>
                            <p>
                                Ta gärna tåget till <a href="https://www.jernhusen.se/hitta-din-station/karlstad-centralstation/" target="_blank" className='link-inline'>Karlstads Centralstation</a>. Denna station byggs om, men tågtrafiken påverkas inte avsevärt då halva stationen byggs om i taget. Om du har frågor om tillgänglighet under ombyggnationen hör av dig till <a href="https://karlstad.se/karlstad-vaxer/projekt/tag-i-tid/karlstad-c---nya-spar-taglagen-och-perronger" target="_blank" className='link-inline'>Karlstads kommun</a>. Från tågstationen tar ni enklast buss till festivalen.
                            </p>
                        </div>
                        <BuyButton>Köp biljetter</BuyButton>
                        <div>
                            <p>
                                Välkomna till Klanglandet, där magin i musiken möter skönheten i naturen och där varje ögonblick blir till en oförglömlig upplevelse. Vi ser fram emot att dela denna fantastiska resa med er!
                            </p>
                        </div>
                        <div>
                            <p>
                                Inga återköp på köpta biljetter.
                            </p>
                        </div>
                    </section>
                </FadeInAnimationWrapper>
                <Curve color={'flower-branch'} placement={'top-right'} />
                <Curve color={'branch-wide'} placement={'bottom-center'} />
            </div>
            {
                activeCardIndex && artists.length > 0 && (
                    <Modal details={artists[activeCardIndex - 1]} setActiveCardIndex={setActiveCardIndex} />
                )
            }
        </>
    );
}

export default TheFestival2024;