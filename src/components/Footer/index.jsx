import { Link, useLocation } from "react-router-dom";
import BuyButton from "../BuyButton";
import './Footer.css';
import { useEffect } from "react";
import SocialMedia from "../SocialMedia";

function Footer() {
    // Use useLocation hook to get current location
    const location = useLocation();
    
    // Scroll to top when path changes
    useEffect(() => {
        window.scrollTo(0, 0);
    }, [location.pathname]);

    const currentYear = new Date().getFullYear();

    return (
        <>
            <footer className="footer">
                <section className="footer__section">
                    <h2>Klanglandet</h2>
                    <time dateTime="2025-07-25 12:00">25-27 JULI 2025</time>
                    <p>ÖSTANÅS, Värmland</p>
                    <SocialMedia />
                </section>

                {/* Uppdatera efter behov - kanske ta bort Om oss på första sidan för att ge plats åt line up? */}
                <nav className="footer__nav">
                    <Link className="link" to={'/festivalen'}>Festivalen</Link>
                    <Link className="link" to={'/festivalen2024'}>Arkiv</Link>
                    <Link className="link" to={'/om-oss'}>Om oss</Link>
                    {/* <Link className="link" to={'/funktionar'}>Bli funktionär</Link> */}
                    <Link className="link" to={'/kontakt'}>Kontakt</Link>
                    <Link className="link" to={'/lineup'}>Lineup</Link>
                    <Link className="link" to={'/workshops'}>Workshops</Link>
                </nav>

                {/* <BuyButton>Köp biljetter</BuyButton> */}
            </footer>
            <div className="watermark"><a href="https://cecilialjungquist.github.io/min-portfolio/" target="_blank">producerad av cecilia ljungquist {currentYear}</a></div>
        </>
    );
}

export default Footer;