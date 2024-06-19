import React, { useEffect, useState } from 'react';
import axios from 'axios';
import Curve from "../../components/Curve";
import FadeInAnimationWrapper from "../../components/FadeInAnimationWrapper";
import Header from "../../components/Header";
import './Lineup.css';
import BuyButton from "../../components/BuyButton";
import { Link } from "react-router-dom";
import ReactPlayer from 'react-player';

function Listen() {
    const [artists, setArtists] = useState([]);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchArtists = async () => {
            try {
                const response = await axios.get('/artists.json');
                const artistsData = response.data?.artists;
                if (Array.isArray(artistsData)) {
                    setArtists(artistsData);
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

    return (
        <div className="lineup-page">
            <Header />
            <FadeInAnimationWrapper>
                <h1>Lyssna på våra artister</h1>
                <div className="lineup-page__artists-section">
                    <div>
                        <p>Lyssna på våra artister</p>
                    </div>
                    {error && <p className="error-message">{error}</p>}
                    <div className="lineup-page__players">
                        {artists.filter(artist => artist.playUrl).map(artist => (
                            <ReactPlayer
                                key={artist.id}
                                className="player"
                                url={artist.playUrl}
                                height="200px"
                            />
                        ))}
                    </div>
                </div>
                <div className="lineup__links">
                    <div>
                        <p>Gå tillbaka?</p>
                        <Link className="link" to={'/lineup'}>Se alla artister</Link>
                    </div>
                    <div className="lineup-page__buy-btn-container">
                        <BuyButton>Köp biljett</BuyButton>
                    </div>
                </div>
            </FadeInAnimationWrapper>
            <Curve color={'blue'} />
            <Curve color={'pink'} />
        </div>
    );
}

export default Listen;
