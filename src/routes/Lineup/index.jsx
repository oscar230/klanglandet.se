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
    const artistsInSlideshow = artists.slice(0, 6);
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
                    <div className="lineup-page__artists-section">
                        <h2>Alla artister</h2>
                        <div className="lineup-page__artists">
                            {artists && artists.map(artist => {
                                console.log('reloads')
                                return (
                                    <article
                                        className={`lineup__artist ${activeCardIndex === artist.id ? 'is-active' : ''}`}
                                        key={artist.id}
                                        onClick={() => handleOnClick(artist.id)}
                                    >
                                        <h3>{artist.name}</h3>
                                    </article>
                                );
                            })}
                        </div>
                    </div>
                    <div className="lineup__volunteer">
                        <p>Vill du vara med och bidra? Bli funktionär!</p>
                        <Link className="button-lookalike" to={'/funktionar'}>Läs mer</Link>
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
            name: 'Oskar Andersson',
            desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed vitae justo eu libero fermentum malesuada. Fusce consectetur orci id eros pulvinar, sed sollicitudin nisi varius. Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas. Nulla facilisi.',
            imgUrl: 'oscar-andersson.png'
        },
        {
            name: 'Lorem Ipsum',
            desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed vitae justo eu libero fermentum malesuada. Fusce consectetur orci id eros pulvinar, sed sollicitudin nisi varius. Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas. Nulla facilisi.',
            imgUrl: 'oscar-andersson.png'
        },
        {
            name: 'Dolor Set',
            desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed vitae justo eu libero fermentum malesuada. Fusce consectetur orci id eros pulvinar, sed sollicitudin nisi varius. Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas. Nulla facilisi.',
            imgUrl: 'oscar-andersson.png'
        },
        {
            name: 'Consectur',
            desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed vitae justo eu libero fermentum malesuada. Fusce consectetur orci id eros pulvinar, sed sollicitudin nisi varius. Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas. Nulla facilisi.',
            imgUrl: 'oscar-andersson.png'
        },
        {
            name: 'Adipiscing Elit',
            desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed vitae justo eu libero fermentum malesuada. Fusce consectetur orci id eros pulvinar, sed sollicitudin nisi varius. Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas. Nulla facilisi.',
            imgUrl: 'oscar-andersson.png'
        },
        {
            name: 'Sed Vitae',
            desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed vitae justo eu libero fermentum malesuada. Fusce consectetur orci id eros pulvinar, sed sollicitudin nisi varius. Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas. Nulla facilisi.',
            imgUrl: 'oscar-andersson.png'
        },
        {
            name: 'Justo Eu Libero',
            desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed vitae justo eu libero fermentum malesuada. Fusce consectetur orci id eros pulvinar, sed sollicitudin nisi varius. Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas. Nulla facilisi.',
            imgUrl: 'oscar-andersson.png'
        },
        {
            name: 'Habitan Tris',
            desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed vitae justo eu libero fermentum malesuada. Fusce consectetur orci id eros pulvinar, sed sollicitudin nisi varius. Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas. Nulla facilisi.',
            imgUrl: 'oscar-andersson.png'
        },
        {
            name: 'Malesuada',
            desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed vitae justo eu libero fermentum malesuada. Fusce consectetur orci id eros pulvinar, sed sollicitudin nisi varius. Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas. Nulla facilisi.',
            imgUrl: 'oscar-andersson.png'
        },
        {
            name: 'DJ Netus',
            desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed vitae justo eu libero fermentum malesuada. Fusce consectetur orci id eros pulvinar, sed sollicitudin nisi varius. Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas. Nulla facilisi.',
            imgUrl: 'oscar-andersson.png'
        },
        {
            name: 'Fermewntum',
            desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed vitae justo eu libero fermentum malesuada. Fusce consectetur orci id eros pulvinar, sed sollicitudin nisi varius. Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas. Nulla facilisi.',
            imgUrl: 'oscar-andersson.png'
        },
        {
            name: 'Fusce Morbi',
            desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed vitae justo eu libero fermentum malesuada. Fusce consectetur orci id eros pulvinar, sed sollicitudin nisi varius. Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas. Nulla facilisi.',
            imgUrl: 'oscar-andersson.png'
        },
    ];

    // Add id based on index and return
    return artists.map((artist, index) => ({
        id: index + 1,
        ...artist
    }));
}

export default Lineup;