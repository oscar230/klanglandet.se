import { useLocation, useNavigate, Link } from "react-router-dom";
import './MobileNav.css';
import BuyButton from "../BuyButton";
import { motion } from "framer-motion";

function MobileNav({ toggle }) {
    const navigate = useNavigate();
    const location = useLocation();

    function navigateTo(path) {
        // Run toggle function if the path is the same
        if (path === location.pathname) {
            toggle(); 
        }
        navigate(path);
    }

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
                <Link to={'/festivalen'} onClick={() => navigateTo('/festivalen')} className={location.pathname === '/festivalen' ? 'active' : ''}>Festivalen</Link>
                <Link to={'/om-oss'} onClick={() => navigateTo('/om-oss')} className={location.pathname === '/om-oss' ? 'active' : ''}>Om oss</Link>
                <Link to={'/funktionar'} onClick={() => navigateTo('/funktionar')} className={location.pathname === '/funktionar' ? 'active' : ''}>Bli funktionär</Link>
            </motion.nav>
            <BuyButton>Biljetter &gt;&gt;</BuyButton>
            <motion.figure className="mobile-nav__logo" onClick={navigateHome} whileTap={{ scale: .9 }}>
                <img src="/logo-round.png" alt="Klanglandet logo. Round image with flowers and sun." />
            </motion.figure>

        </section>
    );
}

export default MobileNav;
