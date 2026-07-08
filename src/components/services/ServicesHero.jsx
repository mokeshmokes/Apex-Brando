import { motion } from 'framer-motion';
import { Phone } from 'lucide-react';
import Button from '../ui/Button';
import './ServicesHero.css';

const ServicesHero = () => {
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.2,
                delayChildren: 0.2,
            },
        },
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.6 },
        },
    };

    return (
        <section className="services-hero">
            <div className="container">
                <motion.div
                    className="services-hero__content"
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                >
                    <motion.p className="services-hero__label" variants={itemVariants}>
                        Our Services
                    </motion.p>

                    <motion.h1 className="services-hero__title" variants={itemVariants}>
                        Everything Your Brand Needs to Turn{' '}
                        <span className="text-gradient">Attention Into Growth</span>
                    </motion.h1>

                    <motion.p className="services-hero__description" variants={itemVariants}>
                        Apex Brando combines strategy, content production, account management,
                        automation, and performance marketing into one connected growth system.
                        Each service supports the next stage of your brand's journey.
                    </motion.p>

                    <motion.div variants={itemVariants}>
                        <Button
                            to="/contact"
                            variant="primary"
                            size="large"
                            icon={Phone}
                        >
                            Book a Strategy Call
                        </Button>
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
};

export default ServicesHero;
