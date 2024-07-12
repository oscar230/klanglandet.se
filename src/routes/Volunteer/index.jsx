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
                <p>Man kan inte längre bli funktionär, men tack för visat intresse. Vi ses på festivalen.</p>
                {/* <div className="volunteer-page__content">
                    <p>Vill du vara funktionär på Klanglandet festival? Beskriv dig själv och varför du vill engagera dig. Vi ser fram emot att höra från dig!</p>
                    <p>Maila oss här: <a href="mailto:klanglandet@proton.me" className="link-inline">klanglandet@proton.me</a></p>
                </div> */}
            </FadeInAnimationWrapper>
            <Curve color={'blue'} />
            <Curve color={'green'} />
            <Curve color={'yellow'} />
        </div>
    );
}

export default Volunteer;