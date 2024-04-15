import { Link, useLocation } from "react-router-dom";
import BuyButton from "../BuyButton";
import './Footer.css';
import { useEffect } from "react";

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
                    <time dateTime="2024-07-19 12:00">19-21 JULI 2024</time>
                    <p>ÖSTANÅS, Värmland</p>
                </section>

                {/* Uppdatera efter behov - kanske ta bort Om oss på första sidan för att ge plats åt line up? */}
                <nav className="footer__nav">
                    <Link to={'/festivalen'}>Festivalen</Link>
                    <Link to={'/om-oss'}>Om oss</Link>
                    <Link to={'/funktionar'}>Bli funktionär</Link>
                    <Link to={'/kontakt'}>Kontakt</Link>
                    <Link to={'/lineup'}>Lineup</Link>
                    <Link to={'/workshops'}>Workshops</Link>
                </nav>

                <BuyButton>Biljetter &gt;&gt;</BuyButton>
            </footer>
            <div className="watermark"><a href="https://cecilialjungquist.github.io/min-portfolio/" target="_blank">cecilialjungquist {currentYear}</a></div>
        </>
    );
}

export default Footer;