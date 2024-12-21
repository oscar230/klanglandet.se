import React, { useEffect, useState } from "react";
import axios from 'axios';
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
    const [artists, setArtists] = useState([]);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchArtists = async () => {
            try {
                const response = await axios.get('/artists.json');
                const artistsData = response.data?.artists;
                if (Array.isArray(artistsData)) {
                    const artistsWithIds = artistsData.map((artist, index) => ({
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

    const artistsInSlideshow = artists.filter(artist => artist.imgUrl != null).slice(0, 9);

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
                        {error && <p className="error-message">{error}</p>}
                        <div className="lineup-page__artists">
                            {artists.map(artist => (
                                <article
                                    className={`lineup__artist ${activeCardIndex === artist.id ? 'is-active' : ''}`}
                                    key={artist.id}
                                    onClick={() => handleOnClick(artist.id)}
                                >
                                    <h3 className="link">{artist.name}</h3>
                                </article>
                            ))}
                        </div>
                    </div>
                    <div className="lineup__links">
                        <div>
                            <p>Vill du tjuvlyssna?</p>
                            <Link className="link" to={'/listen'}>Lyssna på artisternas musik</Link>
                        </div>
                        <div>
                            <p>Sugen på mer än dans?</p>
                            <Link className="link" to={'/workshops'}>Kolla in våra workshops</Link>
                        </div>
                        {/* <div>
                            <p>Eller vill du kanske vara med att bidra?</p>
                            <Link className="link" to={'/funktionar'}>Bli funktionär</Link>
                        </div> */}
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
                activeCardIndex && artists.length > 0 && (
                    <Modal details={artists[activeCardIndex - 1]} setActiveCardIndex={setActiveCardIndex} />
                )
            }
        </>
    );
}

export default Lineup;
