import Curve from "../../components/Curve";
import FadeInAnimationWrapper from "../../components/FadeInAnimationWrapper";
import Header from "../../components/Header";
import './Volunteer.css'

function Volunteer() {
    return (
        <div className="volunteer-page">
            <Header />
            <FadeInAnimationWrapper>
                <h1>Bli funktionär</h1>
                <div className="volunteer-page__content">
                    <p>Vill du vara funktionär på Klanglandet festival? Maila oss här:</p>

                    <a href="mailto:klanglandet@proton.me" className="button-lookalike">
                        klanglandet@proton.me
                    </a>

                    <p>Beskriv dig själv och varför du vill engagera dig.</p>
                    <p>Vi ser fram emot att höra från dig!</p>
                </div>
            </FadeInAnimationWrapper>
            <Curve color={'blue'} />
            <Curve color={'green'} />
            <Curve color={'yellow'} />
        </div>
    );
}

export default Volunteer;