import { Link } from "react-router-dom";
import BuyButton from "../BuyButton";
import './Footer.css';

function Footer() {
    return (
        <footer className="footer">
            <section className="footer__section">
                <h2>Klanglandet</h2>
                <time dateTime="2024-07-19 12:00">19-21 JULI 2024</time>
                <p>ÖSTANÅS, Värmland</p>
            </section>

            <nav className="footer__nav">
                <Link to={'/festivalen'}>Festivalen</Link>
                <Link to={'/om-oss'}>Om oss</Link>
                <Link to={'/funktionar'}>Bli funktionär</Link>
            </nav>

            <BuyButton>Köp biljett</BuyButton>
        </footer>
    );
}

export default Footer;