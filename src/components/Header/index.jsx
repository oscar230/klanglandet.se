import { Link } from "react-router-dom";
import BuyButton from "../BuyButton";
import './Header.css'
import { useState } from "react";
import MobileNav from "../MobileNav";

function Header() {
    const [isDesktop, setIsDesktop] = useState(window.innerWidth > 768);
    const [isOpen, setIsOpen] = useState(false);

    function toggleMenu() {
        if (isOpen) {
            document.body.style.position = 'static';
        } else {
            document.body.style.position = 'fixed';
        }
        setIsOpen(!isOpen);
    }

    return (
        <>
            <header className="header">
                <div className="header__section">
                    <figure className="header__logo">
                        <Link to={'/'}>
                            <img src="/logo-round.png" alt="Klanglandet logo. Round image with flowers and sun." />
                        </Link>
                    </figure>
                    {
                        isDesktop && (
                            <nav className="header__nav">
                                {/* <Link to={'/lineup'}>Lineup</Link> */}
                                <Link to={'/festivalen'}>Festivalen</Link>
                                <Link to={'/om-oss'}>Om oss</Link>
                                <Link to={'/funktionar'}>Bli funktionär</Link>
                            </nav>
                        )
                    }
                </div>
                {
                    isDesktop ? (
                        <div>
                            <BuyButton>Biljetter &gt;&gt;</BuyButton>
                        </div>
                    ) : (
                        <div id="header__hamburger" onClick={toggleMenu} className={`${isOpen ? 'open' : ''}`}>
                            <span></span>
                            <span></span>
                            <span></span>
                            <span></span>
                            <span></span>
                            <span></span>
                        </div>
                    )
                }
            </header>
            {
                isOpen && (
                    <MobileNav toggle={toggleMenu} />
                )
            }

        </>
    );
}

export default Header;