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

    useEffect(() => {
        const fetchArtists = async () => {
            try {
                const response = await axios.get('/artists.json');
                if (Array.isArray(response.data)) {
                    setArtists(response.data);
                } else if (response.data && Array.isArray(response.data.artists)) {
                    // Adjust according to the structure of your JSON data
                    setArtists(response.data.artists);
                } else {
                    console.error('Unexpected data format:', response.data);
                }
            } catch (error) {
                console.error('Error fetching artists data:', error);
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
                    <div className="lineup-page__players">
                        {artists.filter(artist => artist.plyUrl).map(artist => (
                            <ReactPlayer
                                key={artist.id}
                                className="player"
                                url={artist.plyUrl}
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
