import { motion } from "framer-motion";
import './BuyButton.css';

function BuyButton({ children }) {

    function navigate() {
        window.open('https://billetto.se/e/klanglandet-festival-2026-biljetter-1808122', '_blank');
    }

    const stylesWhileTap = {
        backgroundColor: "var(--yellow)",
        color: "var(--bg-black)",
        scale: "0.9"
    }

    return (
        <motion.button className="buy-button" onClick={navigate} whileTap={stylesWhileTap}>
            {children}
        </motion.button>
    );
}

export default BuyButton;