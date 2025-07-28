import './Festival.css';
import { Link } from "react-router-dom";
import Curve from "../../components/Curve";
import FadeInAnimationWrapper from "../../components/FadeInAnimationWrapper";
import Header from "../../components/Header";

function TheFestival2024() {
    return (
        <>
            <div className="the-festival-page">
                <Header />
                <FadeInAnimationWrapper>
                    <section className="the-festival-page__content" >
                        <div>
                            <h1>Festivalen</h1>
                            <p className="subtitle">Festivalen för 2025 ägde rum 25-27 juli i Östanås, Värmland</p>
                            <nav>
                                <Link className="link" to={'/om-oss'}>Om oss</Link>
                                <Link className="link" to={'/kontakt'}>Kontakt</Link>
                            </nav>
                        </div>
                        <div>
                            <h1>Stort tack!</h1>
                            <p>Festivalen för 2025 är avslutad, vi ifrån crew vill med hela våra hjärtan tacka er besökare för ännu en fanstistisk upplaga av Klanglandet.</p>
                            <p>Vi vill också rikta ett speciellt tack till våra funktionärer, artister, markägare, matvagnar, ljustekniker och arrangörer av workshops, som alla har gjort sitt absolut bästa med att skapa vad vi precis har upplevt.</p>
                            <br />
                            <p>Tillsammans gjorde vi något stort, en festival av kärlek och omtanke som vi aldrig glömmer.</p>
                            <p>Ha en fortsatt fin sommar.</p>
                        </div>
                        <div>
                            <p><a href="/info" className="link">Länk till artisterna som spelade</a></p>
                        </div>
                        <div>
                            <p>
                                Inga återköp på köpta biljetter.
                            </p>
                        </div>
                        <h2>Klanglandet i samarbete med Karlstads kommun</h2>
                        <img src="/images/sponsors/karlstads-kommun/PV_Karlstad_RGB_NEG_72.png" alt="Karlstads kommun" className="funding" />
                    </section>
                </FadeInAnimationWrapper>
                <Curve color={'blue'} />
                <Curve color={'pink'} />
            </div>
        </>
    );
}

export default TheFestival2024;