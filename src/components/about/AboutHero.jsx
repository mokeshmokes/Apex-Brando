import { motion, useScroll, useTransform } from 'framer-motion';
import { Phone, Sparkles } from 'lucide-react';
import Button from '../ui/Button';
import './AboutHero.css';

const AboutHero = () => {
    const { scrollYProgress } = useScroll();
    const y1 = useTransform(scrollYProgress, [0, 1], [0, -150]);
    const y2 = useTransform(scrollYProgress, [0, 1], [0, 150]);

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.2,
                delayChildren: 0.1,
            },
        },
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 40, filter: "blur(10px)" },
        visible: {
            opacity: 1,
            y: 0,
            filter: "blur(0px)",
            transition: { duration: 0.8, type: "spring", bounce: 0.4 },
        },
    };

    return (
        <section className="about-hero">
            <div className="about-hero__bg">
                <motion.div className="about-hero__orb orb-primary" style={{ y: y1 }} />
                <motion.div className="about-hero__orb orb-accent" style={{ y: y2 }} />
                <div className="about-hero__grid"></div>
            </div>

            <div className="container" style={{ position: 'relative', zIndex: 1 }}>
                <motion.div
                    className="about-hero__content"
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                >
                    <motion.div variants={itemVariants}>
                        <div className="about-hero__label-wrapper">
                            <span className="about-hero__label">
                                <Sparkles size={16} /> About Apex Brando
                            </span>
                            <div className="about-hero__label-glow"></div>
                        </div>
                    </motion.div>

                    <motion.h1 className="about-hero__title" variants={itemVariants}>
                        We Don't Just Create Content.{' '}
                        <br className="hide-on-mobile" />
                        <span className="text-gradient animated-gradient">We Build Systems That Scale Brands.</span>
                    </motion.h1>

                    <motion.p className="about-hero__description" variants={itemVariants}>
                        Apex Brando helps businesses transform attention into authority, trust,
                        sales, and scalable growth through strategic social media marketing and
                        performance-driven content systems.
                    </motion.p>

                    <motion.div variants={itemVariants} className="about-hero__cta-wrapper">
                        <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                            <Button
                                to="/contact"
                                variant="primary"
                                size="large"
                                icon={Phone}
                                className="about-hero__btn"
                            >
                                Book a Strategy Call
                            </Button>
                        </motion.div>
                        <div className="cta-glow"></div>
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
};

export default AboutHero;
