import './Festival.css';
import { Link } from "react-router-dom";
import Curve from "../../components/Curve";
import FadeInAnimationWrapper from "../../components/FadeInAnimationWrapper";
import Header from "../../components/Header";
import BuyButton from '../../components/BuyButton';
import SocialMedia from "../../components/SocialMedia";

const instagramLink = 'https://www.instagram.com/klanglandet/';
const facebookLink = 'https://www.facebook.com/events/1369322564677421';

function TheFestival2024() {
    return (
        <>
            <div className="the-festival-page">
                <Header />
                <FadeInAnimationWrapper>
                    <section className="the-festival-page__content" >
                        <div>
                            <h1>Klanglandet Festival 2026</h1>
                            <p className="subtitle">24-26 Juli i Östanås, Värmland</p>
                            <nav>
                                <Link className="link" to={'/om-oss'}>Om oss</Link>
                                <Link className="link" to={'/kontakt'}>Kontakt</Link>
                            </nav>
                        </div>
                        <div className='the-festival-page__content__poster'>
                            <img src="images/poster.jpg" alt="En rosa och grön affish av en blomma, all informativ text i bilden återfinns i brödtexten på denna sida." />
                        </div>
                        <div>
                            <h1>Tack!</h1>
                            <p>Tack för att ni besökte oss i Östanås i år, vår tredje upplaga av Klanglandet festival.</p>
                            <p>Om du vill engagera dig i vår ideella förening hör gärna av dig till oss.</p>
                            <p><br />Mail: <a href="mailto:hej@klanglandet.se" className="link-inline">hej@klanglandet.se</a></p>
                            <SocialMedia />
                            <p>Ha en fortsatt fin sommar.</p>
                            <p>Mvh Klanglandet crew.</p>
                        </div>
                    </section>
                </FadeInAnimationWrapper>
                <Curve color={'blue'} />
                <Curve color={'pink'} />
            </div>
        </>
    );
}

export default TheFestival2024;