import { Link } from "react-router-dom";
import './Landing.css';
import Curve from "../../components/Curve";
import { useState } from "react";
import BuyButton from "../../components/BuyButton";
import FadeInAnimationWrapper from "../../components/FadeInAnimationWrapper";


function Landing() {
    const [isDesktop, setIsDesktop] = useState(window.innerWidth > 768);

    return (
        <div className="landing-page">
            {
                isDesktop && (
                    <header className="landing-page__header">
                        {/* <BuyButton>Köp biljetter</BuyButton> */}
                    </header>
                )
            }
            <FadeInAnimationWrapper delay={.3}>
                <section className="landing-page__hero" >
                    <figure>
                        <img src="/logo-round.png" alt="Klanglandet logo. Round image with flowers and sun." />
                    </figure>
                    <nav className="landing-page__nav">
                        <Link to={'/festivalen'} className="landing-page__link">Festivalen<br />2025 25-27 juli</Link>
                        <Link to={'/om-oss'} className="landing-page__link">Om oss</Link>
                        {/* <Link to={'/funktionar'} className="landing-page__link">Bli funktionär</Link> */}
                        <Link to={'/medlem'} className="landing-page__link">Bli medlem</Link>
                        {
                            isDesktop ?
                                <div className="landing-page__cta">
                                    <a href="https://billetto.se/ticket_buyer/offers/0285a771-8b3a-40e5-b37b-8266c9419959" target="_blank" className="landing-page__link">Köp biljetter här</a>
                                    <svg className="landing-page__svg--arrow" width="74" height="24" viewBox="0 0 74 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M73.0607 13.0607C73.6464 12.4749 73.6464 11.5251 73.0607 10.9393L63.5147 1.3934C62.9289 0.807612 61.9792 0.807612 61.3934 1.3934C60.8076 1.97918 60.8076 2.92893 61.3934 3.51472L69.8787 12L61.3934 20.4853C60.8076 21.0711 60.8076 22.0208 61.3934 22.6066C61.9792 23.1924 62.9289 23.1924 63.5147 22.6066L73.0607 13.0607ZM0 13.5H72V10.5H0V13.5Z" fill="#F7EBAE" />
                                    </svg>
                                </div>
                                :
                                <BuyButton>KÖP BILJETTER</BuyButton>
                        } */}
                    </nav>
                </section>
            </FadeInAnimationWrapper>

            <section className="landing-page__curves">
                <Curve color='pink' />
                <Curve color='yellow' />
                <Curve color='blue' />
                <Curve color='green' />
            </section>
        </div>
    );
}

export default Landing;