import { useLocation, useNavigate, Link } from "react-router-dom";
import './MobileNav.css';
import BuyButton from "../BuyButton";
import { motion } from "framer-motion";

function MobileNav({ toggle }) {
    const navigate = useNavigate();
    const location = useLocation();

    function navigateHome() {
        toggle();
        navigate('/');
    }

    return (
        <section className="mobile-nav__container">

            <motion.nav
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: .5, type: "spring", stiffness: 100 }}
                className="mobile-nav"
            >
                <Link to={'/festivalen'} onClick={toggle} className={location.pathname === '/festivalen' ? 'active' : ''}>Festivalen</Link>
                <Link to={'/om-oss'} onClick={toggle} className={location.pathname === '/om-oss' ? 'active' : ''}>Om oss</Link>
                <Link to={'/medlem'} onClick={toggle} className={location.pathname === '/medlem' ? 'active' : ''}>Bli medlem</Link>
                {/* <Link to={'/funktionar'} onClick={toggle} className={location.pathname === '/funktionar' ? 'active' : ''}>Bli funktionär</Link> */}
            </motion.nav>
            {/* <BuyButton>Köp biljetter</BuyButton> */}
            <motion.figure className="mobile-nav__logo" onClick={navigateHome} whileTap={{ scale: .9 }}>
                <img src="/logo-round.png" alt="Klanglandet logo. Round image with flowers and sun." />
            </motion.figure>

        </section>
    );
}

export default MobileNav;
