import Curve from "../../components/Curve";
import FadeInAnimationWrapper from "../../components/FadeInAnimationWrapper";
import Header from "../../components/Header";
import './Contact.css';

function Contact() {

    return (
        <div className="contact-page">
            <Header />
            <FadeInAnimationWrapper>
                <h1>Kontakt</h1>
                <div className="contact-page__content">
                    <p>Undrar du över något?
                        <br/>
                        Tveka inte att kontakta oss!</p>

                    <a href="mailto:klanglandet@proton.me" className="link">
                        klanglandet@proton.me
                    </a>
                </div>
            </FadeInAnimationWrapper>
            <Curve color={'blue'} />
            <Curve color={'green'} />
        </div>
    );
}

export default Contact;