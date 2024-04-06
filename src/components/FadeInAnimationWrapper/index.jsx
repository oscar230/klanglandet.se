import { motion } from "framer-motion";

function FadeInAnimationWrapper({ children, delay }) {
    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: .5, delay: delay, type: "spring", stiffness: 100 }}
        >
            {children}
        </motion.div>
    );
}

export default FadeInAnimationWrapper;