import { motion } from 'framer-motion';
import { Phone } from 'lucide-react';
import Button from '../ui/Button';
import './AboutHero.css';

const AboutHero = () => {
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
        <section className="about-hero">
            <div className="container">
                <motion.div
                    className="about-hero__content"
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                >
                    <motion.p className="about-hero__label" variants={itemVariants}>
                        About Apex Brando
                    </motion.p>

                    <motion.h1 className="about-hero__title" variants={itemVariants}>
                        We Don't Just Create Content.{' '}
                        <span className="text-gradient">We Build Systems That Scale Brands.</span>
                    </motion.h1>

                    <motion.p className="about-hero__description" variants={itemVariants}>
                        Apex Brando helps businesses transform attention into authority, trust,
                        sales, and scalable growth through strategic social media marketing and
                        performance-driven content systems.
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

export default AboutHero;
