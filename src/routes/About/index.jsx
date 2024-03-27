import { useRef } from "react";
import Curve from "../../components/Curve";
import Header from "../../components/Header";
import { motion, useScroll } from "framer-motion";
import './About.css';
import BuyButton from "../../components/BuyButton";

function About() {
    const ref = useRef(null);
    const { scrollYProgress } = useScroll({ container: ref, layoutEffect: false });
    console.log(scrollYProgress)

    return (
        <div className="about-page">
            <Header />
            <div className="about-page__content" ref={ref}>
                <h1>Om oss</h1>
                <p>
                    Klanglandet är mycket mer än bara en ideell förening. Vi är en passionerad grupp individer som brinner för att skapa och dela unika musik- och konstupplevelser, och vi tror starkt på att kultur ska vara tillgänglig för alla, oavsett var de befinner sig. Genom vårt engagemang som ideell förening strävar vi efter att inte bara underhålla utan också utmana och inspirera vår publik att utforska nya dimensioner av konst och kreativitet.
                </p>
                <button>Kontakta oss</button>
                <p>
                    Vårt hjärta och själ ligger i att skapa och främja audiovisuella uttryck genom musik och konst. Vi ser konst och musik som kraftfulla verktyg för att förmedla känslor, tankar och erfarenheter som kan förena människor och överbygga kulturella och geografiska klyftor. Genom att vara en plattform för experimenterande och gränsöverskridande samarbeten mellan kreatörer från olika bakgrunder och discipliner strävar vi efter att skapa en levande och inkluderande kulturscen.
                </p>
                <p>
                    En viktig del av vår mission är att främja och sprida kunskap om dans, konst och elektronisk musik. Vi tror att genom utbildning, workshops och föreläsningar kan vi bidra till att bredda förståelsen och uppskattningen för dessa konstformer. Genom att öka tillgången till konst och musik för människor i alla åldrar och bakgrunder, hoppas vi inspirera och uppmuntra nästa generation av konstnärer och kreatörer att följa sina passioner.
                </p>
                <p>
                    En av våra mest spännande initiativ är vår planerade årliga musikfestival, som är en central del av vår verksamhet och planeras med stor omsorg av våra medlemmar. Det är en kollektiv ansträngning där vi alla bidrar med vår passion och expertis för att skapa en unik och minnesvärd upplevelse för våra besökare. Festivalen kommer att vara en plattform för att upptäcka nya talanger och njuta av favoriter inom konst och musik, samtidigt som den kommer att erbjuda interaktiva aktiviteter och workshops där deltagarna kan delta aktivt och lära sig mer om olika konstnärliga uttryckssätt.
                </p>
                <div>
                    <BuyButton>Köp biljetter</BuyButton>
                </div>
                {/* <svg className="about-page__arrow" width="24" height="224" viewBox="0 0 24 224" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M10.9393 223.061C11.5251 223.646 12.4749 223.646 13.0607 223.061L22.6066 213.515C23.1924 212.929 23.1924 211.979 22.6066 211.393C22.0208 210.808 21.0711 210.808 20.4853 211.393L12 219.879L3.51473 211.393C2.92894 210.808 1.97919 210.808 1.39341 211.393C0.807621 211.979 0.807621 212.929 1.39341 213.515L10.9393 223.061ZM10.5 6.55671e-08L10.5 222L13.5 222L13.5 -6.55671e-08L10.5 6.55671e-08Z" fill="#FFFEF5" />
                </svg> */}
            </div>


            <section className="about-page__curves">
                <Curve color={'blue'} />
                <Curve color={'yellow'} />
                <Curve color={'green'} />
            </section>
        </div>
    );
}

export default About;