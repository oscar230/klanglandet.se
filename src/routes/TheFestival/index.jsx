import { Link } from "react-router-dom";
import BuyButton from "../../components/BuyButton";
import Curve from "../../components/Curve";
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
                        <br />
                        <nav>
                            <Link className="link" to={'/om-oss'}>Om oss</Link>
                            <Link className="link" to={'/kontakt'}>Kontakt</Link>
                        </nav>
                    </div>
                </section>
            </FadeInAnimationWrapper>
        </div>
    );
}

export default TheFestival;