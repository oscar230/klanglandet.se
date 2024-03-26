import { motion } from "framer-motion";

function BuyButton({ children }) {

    function navigate() {
        window.open('https://billetto.se/ticket_buyer/offers/0285a771-8b3a-40e5-b37b-8266c9419959', '_blank');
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