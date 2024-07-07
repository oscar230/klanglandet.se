import Curve from "../../components/Curve";
import Header from "../../components/Header";
import './About.css';
import BuyButton from "../../components/BuyButton";
import FadeInAnimationWrapper from "../../components/FadeInAnimationWrapper";
import { Link } from "react-router-dom";

function About() {

    return (
        <div className="about-page">
            <Header />
            <FadeInAnimationWrapper>
                <div className="about-page__content" >
                    <h1>Om oss</h1>
                    <p>
                        Klanglandet är mycket mer än bara en ideell förening. Vi är en passionerad grupp individer som brinner för att skapa och dela unika musik- och konstupplevelser, och vi tror starkt på att kultur ska vara tillgänglig för alla, oavsett var de befinner sig. Genom vårt engagemang som ideell förening strävar vi efter att inte bara underhålla utan också utmana och inspirera vår publik att utforska nya dimensioner av konst och kreativitet.
                    </p>
                    <nav>
                        <Link to={'/kontakt'} className="link">Kontakta oss</Link>
                        <Link to={'/stadgar'} className="link">Stadgar</Link>
                        <Link to={'https://forms.gle/FkNqjdNsPZzEyXnQ8'} className="link">Bli medlem</Link>
                    </nav>
                    <p>
                        Vårt hjärta och själ ligger i att skapa och främja audiovisuella uttryck genom musik och konst. Vi ser konst och musik som kraftfulla verktyg för att förmedla känslor, tankar och erfarenheter som kan förena människor och överbygga kulturella och geografiska klyftor. Genom att vara en plattform för experimenterande och gränsöverskridande samarbeten mellan kreatörer från olika bakgrunder och discipliner strävar vi efter att skapa en levande och inkluderande kulturscen.
                    </p>
                    <p>
                        En viktig del av vår mission är att främja och sprida kunskap om dans, konst och elektronisk musik. Vi tror att genom utbildning, workshops och föreläsningar kan vi bidra till att bredda förståelsen och uppskattningen för dessa konstformer. Genom att öka tillgången till konst och musik för människor i alla åldrar och bakgrunder, hoppas vi inspirera och uppmuntra nästa generation av konstnärer och kreatörer att följa sina passioner.
                    </p>
                    <p>
                        En av våra mest spännande initiativ är vår planerade årliga musikfestival, som är en central del av vår verksamhet och planeras med stor omsorg av våra medlemmar. Det är en kollektiv ansträngning där vi alla bidrar med vår passion och expertis för att skapa en unik och minnesvärd upplevelse för våra besökare. Festivalen kommer att vara en plattform för att upptäcka nya talanger och njuta av favoriter inom konst och musik, samtidigt som den kommer att erbjuda interaktiva aktiviteter och workshops där deltagarna kan delta aktivt och lära sig mer om olika konstnärliga uttryckssätt.
                    </p>
                    <div className="about-page__btn-container">
                        <BuyButton>Köp biljetter</BuyButton>
                    </div>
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

export default About;