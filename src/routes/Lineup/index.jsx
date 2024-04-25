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
    const artistsInSlideshow = artists.slice(0, 9);
    // console.log(artistsInSlideshow);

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
                        <p>
                            Mer TBA...
                        </p>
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
            name: 'Oscar',
            desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed vitae justo eu libero fermentum malesuada. Fusce consectetur orci id eros pulvinar, sed sollicitudin nisi varius. Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas. Nulla facilisi.',
            imgUrl: 'lineup/oscar.png',
            publishedAt: new Date('2024-04-23')
        },
        {
            name: 'DJ Diskmachine',
            desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed vitae justo eu libero fermentum malesuada. Fusce consectetur orci id eros pulvinar, sed sollicitudin nisi varius. Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas. Nulla facilisi.',
            imgUrl: 'lineup/diskmachine.jpg',
            publishedAt: new Date('2024-04-23')
        },
        {
            name: 'Folo',
            desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed vitae justo eu libero fermentum malesuada. Fusce consectetur orci id eros pulvinar, sed sollicitudin nisi varius. Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas. Nulla facilisi.',
            imgUrl: 'lineup/olof.PNG',
            publishedAt: new Date('2024-04-25')
        },
        {
            name: 'Seb',
            desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed vitae justo eu libero fermentum malesuada. Fusce consectetur orci id eros pulvinar, sed sollicitudin nisi varius. Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas. Nulla facilisi.',
            imgUrl: 'lineup/seb.jpg',
            publishedAt: new Date('2024-05-03')
        },
        {
            name: 'Adipiscing Elit',
            desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed vitae justo eu libero fermentum malesuada. Fusce consectetur orci id eros pulvinar, sed sollicitudin nisi varius. Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas. Nulla facilisi.',
            imgUrl: '/lineup/oscar.png',
            publishedAt: new Date('2024-05-03')
        },
        {
            name: 'Sed Vitae',
            desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed vitae justo eu libero fermentum malesuada. Fusce consectetur orci id eros pulvinar, sed sollicitudin nisi varius. Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas. Nulla facilisi.',
            imgUrl: '/lineup/oscar.png',
            publishedAt: new Date('2024-05-03')
        },
        {
            name: 'Justo Eu Libero',
            desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed vitae justo eu libero fermentum malesuada. Fusce consectetur orci id eros pulvinar, sed sollicitudin nisi varius. Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas. Nulla facilisi.',
            imgUrl: '/lineup/oscar.png',
            publishedAt: new Date('2024-05-10')
        },
        {
            name: 'Habitan Tris',
            desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed vitae justo eu libero fermentum malesuada. Fusce consectetur orci id eros pulvinar, sed sollicitudin nisi varius. Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas. Nulla facilisi.',
            imgUrl: '/lineup/oscar.png',
            publishedAt: new Date('2024-05-10')
        },
        {
            name: 'Malesuada',
            desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed vitae justo eu libero fermentum malesuada. Fusce consectetur orci id eros pulvinar, sed sollicitudin nisi varius. Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas. Nulla facilisi.',
            imgUrl: '/lineup/oscar.png',
            publishedAt: new Date('2024-05-10')
        },
        {
            name: 'DJ Netus',
            desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed vitae justo eu libero fermentum malesuada. Fusce consectetur orci id eros pulvinar, sed sollicitudin nisi varius. Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas. Nulla facilisi.',
            imgUrl: '/lineup/oscar.png',
            publishedAt: new Date('2024-05-17')
        },
        {
            name: 'Fermewntum',
            desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed vitae justo eu libero fermentum malesuada. Fusce consectetur orci id eros pulvinar, sed sollicitudin nisi varius. Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas. Nulla facilisi.',
            imgUrl: '/lineup/oscar.png',
            publishedAt: new Date('2024-05-17')
        },
        {
            name: 'Fusce Morbi',
            desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed vitae justo eu libero fermentum malesuada. Fusce consectetur orci id eros pulvinar, sed sollicitudin nisi varius. Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas. Nulla facilisi.',
            imgUrl: '/lineup/oscar.png',
            publishedAt: new Date('2024-05-17')
        },
    ];

    // Add id based on index and return
    const artistsWithIds = artists.map((artist, index) => ({
        id: index + 1,
        ...artist
    }));

    const today = new Date();

    return artistsWithIds.filter(artist => artist.publishedAt <= today);
}

export default Lineup;