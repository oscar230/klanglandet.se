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
                <Link to={'/festival'} onClick={toggle} className={location.pathname === '/festival' ? 'active' : ''}>Festivalen</Link>
                <Link to={'/konstbrigaden'} onClick={toggle} className={location.pathname === '/konstbrigaden' ? 'active' : ''}>Konstbrigaden</Link>
                <Link to={'/om-oss'} onClick={toggle} className={location.pathname === '/om-oss' ? 'active' : ''}>Om oss</Link>
            </motion.nav>
            <BuyButton>Köp biljetter</BuyButton>
            <motion.figure className="mobile-nav__logo" onClick={navigateHome} whileTap={{ scale: .9 }}>
                <img src="/images/logo-round.png" alt="Klanglandet logo. Round image with flowers and sun." />
            </motion.figure>

        </section>
    );
}

export default MobileNav;
