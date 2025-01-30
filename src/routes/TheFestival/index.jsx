import { Link } from "react-router-dom";
import BuyButton from "../../components/BuyButton";
import FadeInAnimationWrapper from "../../components/FadeInAnimationWrapper";
import Header from "../../components/Header";
import './TheFestival.css';

function TheFestival() {
    return (
        <div className="the-festival-page">
            <Header />
            <FadeInAnimationWrapper>
                <section className="the-festival-page__content" >
                    <div>
                        <h1>Festivalen</h1>
                        <p className="subtitle">Festivalen för 2025 hålls 25-27 juli i <a className="subtitle" href="#location">Östanås, Värmland</a></p>
                        <nav>
                            <Link className="link" to={'/om-oss'}>Om oss</Link>
                            <Link className="link" to={'/kontakt'}>Kontakt</Link>
                        </nav>
                    </div>
                    <div>
                        <BuyButton>köp biljetter</BuyButton>
                    </div>
                    <div className="the-festival-page__content__posters">
                        <div className="the-festival-page__content__poster">
                            <a href="https://www.instagram.com/klanglandet/" target="_blank">
                                <img src="/festival-2025-teaser.jpeg" alt="Bild av logotyp och dansande människor för att introducera festivalen 2025, texten säger 2025 25-27 juli." />
                            </a>
                        </div>
                    </div>
                </section>
            </FadeInAnimationWrapper>
        </div>
    );
}

export default TheFestival;