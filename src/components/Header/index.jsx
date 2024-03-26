import { Link } from "react-router-dom";
import BuyButton from "../BuyButton";
import './Header.css'

function Header() {

    return (
        <header className="header">
            <div className="header__section">
                <figure className="header__logo">
                    <Link to={'/'}>
                        <img src="/logo-round.png" alt="Klanglandet logo. Round image with flowers and sun." />
                    </Link>
                </figure>
                <nav className="header__nav">
                    <Link to={'/festivalen'}>Festivalen</Link>
                    <Link to={'/om-oss'}>Om oss</Link>
                    <Link to={'/funktionar'}>Funktionär</Link>
                </nav>
            </div>
            <div>
                <BuyButton>Biljetter &gt;&gt;</BuyButton>
            </div>
        </header>
    );
}

export default Header;