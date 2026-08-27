import { motion } from 'framer-motion';

const PageTransition = ({ children }) => {
    const pageVariants = {
        initial: {
            opacity: 0,
            y: 12,
        },
        animate: {
            opacity: 1,
            y: 0,
            transition: {
                duration: 0.35,
                ease: [0.16, 1, 0.3, 1], // Fluid Apple-style easeOut
            },
        },
        exit: {
            opacity: 0,
            y: -12,
            transition: {
                duration: 0.25,
                ease: [0.7, 0, 0.84, 0],
            },
        },
    };

    return (
        <motion.div
            initial="initial"
            animate="animate"
            exit="exit"
            variants={pageVariants}
        >
            {children}
        </motion.div>
    );
};

export default PageTransition;
