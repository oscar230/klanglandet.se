import { Link, NavLink } from "react-router-dom";
import BuyButton from "../BuyButton";
import './Header.css'
import { useState } from "react";
import MobileNav from "../MobileNav";

function Header() {
    const [isDesktop, setIsDesktop] = useState(window.innerWidth > 1024);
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
                                {/* <NavLink to={'/lineup'}>Lineup</NavLink> */}
                                <NavLink to={'/festivalen'}>Festivalen</NavLink>
                                <NavLink to={'/om-oss'}>Om oss</NavLink>
                                <NavLink to={'/medlem'}>Bli medlem</NavLink>
                                {/* <NavLink to={'/funktionar'}>Bli funktionär</NavLink> */}
                            </nav>
                        )
                    }
                </div>
                {
                    isDesktop ? (
                        <div>
                            {/* <BuyButton>Köp biljetter</BuyButton> */}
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