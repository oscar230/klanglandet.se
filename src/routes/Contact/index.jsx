import Curve from "../../components/Curve";
import FadeInAnimationWrapper from "../../components/FadeInAnimationWrapper";
import Header from "../../components/Header";
import './Contact.css';
import SocialMedia from "../../components/SocialMedia";

function Contact() {

    return (
        <div className="contact-page">
            <Header />
            <FadeInAnimationWrapper>
                <h1>Kontakt</h1>
                <div className="contact-page__content">
                    <p>Undrar du över något? Tveka inte med att kontakta oss.<br />Mail: <a href="mailto:hej@klanglandet.se" className="link-inline">hej@klanglandet.se</a></p>
                    <SocialMedia />
                </div>
            </FadeInAnimationWrapper>
            <Curve color={'blue'} />
            <Curve color={'green'} />
        </div>
    );
}

export default Contact;