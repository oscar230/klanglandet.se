import Curve from "../../components/Curve";
import Header from "../../components/Header";
import './Map.css';
import FadeInAnimationWrapper from "../../components/FadeInAnimationWrapper";
import { Link } from "react-router-dom";

function Map() {

    return (
        <div className="about-page">
            <Header />
            <FadeInAnimationWrapper>
                <div className="about-page__content" >
                    <h1>Under festivalen</h1>
                    <h2>Festivalkarta</h2>
                    <ul className="map-legend">
                        <li>
                            <p>Vid symbolen <img src="/map/information.png" alt="Informationssymbolen som syns på kartan" /> finns information, karta, brandsläckare och förbandslåda.</p>
                        </li>
                        <li>
                            <p>Det finns en samlingsplats för krissituationer på gräsmattan vid entrén.</p>
                        </li>
                    </ul>
                    <a href="/map/map_a1.png" target="_blank">
                        <img className="map" src="/map/map_a1.png" alt="Karta över festivalområdet" />
                    </a>
                    <h2>Trivselregler</h2>
                    <p>
                        <ul className="rules">
                            <li><p>Ingen rasism, homofobi, sexism eller kränkande glåpord.</p></li>
                            <li><p>Inga glasflaskor.</p></li>
                            <li><p>4 meter mellan tält och fordon på campingen, prata med arrangörer om du vill få ett undantag för detta.</p></li>
                            <li><p>Hämta ditt festivalarmband i entrén innan du parkerar eller sätter ner ditt tält, detta armband ska vara på under hela festivalen.</p></li>
                        </ul>
                    </p>
                    <p>Om man bryter mot dessa trivselregler kan man bli avstängd från festivalen.</p>
                    <h2>Lost and found</h2>
                    <p>Upphittade värdesaker hittar ni i baracken vid entrén, fråga en arrangör ifall du behöver tillgång till baracken. Det är inte tillåtet att beträda baracken utan tillstånd från en arrangör.</p>
                    <h2>Musik</h2>
                    <a href="/poster-lineup.png" target="_blank">
                        <img className="poster" src="/poster-lineup.png" alt="Poster of artist lineup" />
                    </a>
                    <h2>Aktiviteter</h2>
                    <a href="/poster-workshops.png" target="_blank">
                        <img className="poster" src="/poster-workshops.png" alt="Poster of workshop lineup" />
                    </a>
                </div>
            </FadeInAnimationWrapper>

            <section className="about-page__curves">
                <Curve color={'blue'} />
                <Curve color={'yellow'} />
                <Curve color={'green'} />
            </section>
        </div>
    );
}

export default Map;