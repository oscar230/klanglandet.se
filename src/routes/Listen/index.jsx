import React from 'react';
import Curve from "../../components/Curve";
import FadeInAnimationWrapper from "../../components/FadeInAnimationWrapper";
import Header from "../../components/Header";
import './Lineup.css';
import BuyButton from "../../components/BuyButton";
import { Link } from "react-router-dom";
import ReactPlayer from 'react-player';

function Listen() {
    const artists = getArtists();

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
                        {artists && artists.filter(artist => artist.plyUrl).map(artist => (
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

function getArtists() {
    const artists = [
        {
            name: 'Samir Yosufi',
            desc: 'Inte bara en framstående DJ utan också en radioproducent och programledare från Stockholm...',
            imgUrl: '/lineup/samir-yosufi.png',
            plyUrl: 'https://soundcloud.com/samiryosufi/skogsmuller2'
        },
        {
            name: 'Fred White',
            desc: 'I have been a DJ since the early 90-ties...',
            imgUrl: '/lineup/fred-white.png',
            plyUrl: 'https://soundcloud.com/fred-white/djset-rituals-chihuahua-gothenburg-sweden'
        },
        {
            name: 'Stockholm Steppers',
            desc: 'De hämtar majoriteten av sin inspiration från den brittiska undergroundscenen...',
            imgUrl: '/lineup/stockholm-steppers.png'
        },
        {
            name: 'HeLa',
            desc: 'Med många års erfarenhet av att spela psykedelisk musik...',
            imgUrl: '/lineup/hela.png',
            plyUrl: 'https://soundcloud.com/loaspirit/audhumbla'
        },
        {
            name: 'Dj Diskmachine',
            desc: 'DJ Diskmachine från Karlstad är en av medgrundarna till musikkollektivet Grupp 054...',
            imgUrl: '/lineup/dj-diskmachine.png',
            plyUrl: 'https://soundcloud.com/grupp054/soon-radio-djdiskmachine',
        },
        {
            name: 'Stream - Seb',
            desc: 'I över 16 år har Stream kurerat dansgolv både i Sverige och utomlands...',
            imgUrl: '/lineup/stream.png',
            plyUrl: 'https://soundcloud.com/grupp054/soon-radio-stream-1'
        },
        {
            name: 'J.Nordström B2B Phatcap',
            imgUrl: '/lineup/j-nordstrom-b2b-phatcap.png',
            plyUrl: 'https://soundcloud.com/grupp054/soon-radio-phatcap-j-nordstrom'
        },
        {
            name: 'Oscar',
            desc: 'Ni kanske har hört Oscars DJ-set på dunkla scener runtom i Karlstad...',
            imgUrl: '/lineup/oscar.png',
            plyUrl: 'https://soundcloud.com/grupp054/soon-radio-oscar-2'
        },
        {
            name: 'Nayan',
            desc: 'Om ni missat honom förr vill ni inte göra det igen, här har vi honom: Nayan...',
            imgUrl: '/lineup/nayan.png'
        },
        {
            name: 'Pinpi Airlines',
            desc: 'Pinpi Airlines kommer bjuda på en blandning av dub, house techno disco you name it.',
            imgUrl: '/lineup/pinpi-airlines.png'
        },
        {
            name: 'LoA',
            desc: 'LoA är en mångfacetterad konstnär som ständigt söker nya sätt att uttrycka sig med...',
            imgUrl: '/lineup/loa.png',
            plyUrl: 'https://soundcloud.com/loaspirit/path-of-samhain'
        },
        {
            name: 'Schvlle',
            desc: 'Han är en dynamisk house/techno DJ som kännetecknas av sitt melodiska fokus...',
            imgUrl: '/lineup/schvlle.png',
            plyUrl: 'https://soundcloud.com/grupp054/soon-radio-schulle'
        },
        {
            name: 'Evvs',
            desc: 'Vad mer kan man önska sig en solig dag än ett uppiggande Nu Disco set med: Evvs!...',
            imgUrl: '/lineup/evvs.png',
            plyUrl: 'https://soundcloud.com/grupp054/soon-radio-evvs'
        },
        {
            name: 'Lymmelaktig',
            desc: 'Lymmelaktig, Dj Airbag eller the Original Rudeboy - kärt barn har många namn...',
            imgUrl: '/lineup/lymmelaktig.png',
            plyUrl: 'https://soundcloud.com/grupp054/soon-radio-lymmelaktig'
        },
        {
            name: 'Dj Kugg',
            desc: 'Kugg har snackat ihop sig med Samira och kommer fortsätta spela toner avsedda för stranden...',
            imgUrl: '/lineup/dj-kugg.png',
            plyUrl: 'https://soundcloud.com/grupp054/soon-radio-dj-kugg'
        },
        {
            name: 'Samira Ari',
            desc: 'Samira samlar och spelar alltifrån italodisko och electrofunk till äldre och modern house...',
            imgUrl: '/lineup/samira-ari.png'
        },
        {
            name: 'Re-Lo',
            desc: 'Följ med på en omvälvande upplevelse när Re-Lo levererar sina snabba basgångar...',
            imgUrl: '/lineup/re-lo.png'
        },
        {
            name: 'Tinkerbell',
            desc: 'Gör dig redo för en magisk upplevelse, för här kommer en scen av ren förtrollning...',
            imgUrl: '/lineup/tinkerbell.png',
            plyUrl: 'https://soundcloud.com/grupp054/soon-radio-tinkerbell'
        },
        {
            name: 'DJ Sunk',
            imgUrl: '/lineup/dj-sunk.png'
        },
        {
            name: 'Jim 3.5',
            imgUrl: '/lineup/jim-35.png'
        },
        {
            name: 'Elvira',
            imgUrl: '/lineup/elvira.png'
        },
        {
            name: 'Marcus Sjögren'
        },
        {
            name: 'Victor'
        },
        {
            name: 'Kirill'
        }
    ];

    return artists.map((artist, index) => ({
        id: index + 1,
        ...artist
    }));
}

export default Listen;
