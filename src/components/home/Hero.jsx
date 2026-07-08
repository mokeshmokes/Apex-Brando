import { motion } from 'framer-motion';
import { Phone, TrendingUp } from 'lucide-react';
import Button from '../ui/Button';
import { CTA, MESSAGES } from '../../utils/constants';
import './Hero.css';

const Hero = () => {
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.2,
                delayChildren: 0.3,
            },
        },
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.6, ease: 'easeOut' },
        },
    };

    return (
        <section className="hero">
            <div className="hero__background">
                <div className="hero__gradient"></div>
            </div>

            <div className="container">
                <motion.div
                    className="hero__content"
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                >
                    <motion.div className="hero__badge" variants={itemVariants}>
                        <TrendingUp size={16} />
                        <span>Trusted by 100+ Growing Businesses</span>
                    </motion.div>

                    <motion.h1 className="hero__title" variants={itemVariants}>
                        The <span className="text-gradient">10X Revenue Blueprint</span>
                    </motion.h1>

                    <motion.h2 className="hero__subtitle" variants={itemVariants}>
                        Social Media Marketing That Scales
                    </motion.h2>

                    <motion.p className="hero__description" variants={itemVariants}>
                        {MESSAGES.subhero}
                    </motion.p>

                    <motion.div className="hero__cta" variants={itemVariants}>
                        <Button
                            to="/contact"
                            variant="primary"
                            size="large"
                            icon={Phone}
                        >
                            {CTA.primary}
                        </Button>
                        <Button
                            to="/results"
                            variant="outline"
                            size="large"
                        >
                            {CTA.secondary}
                        </Button>
                    </motion.div>

                    <motion.div className="hero__trust" variants={itemVariants}>
                        <div className="hero__trust-item">
                            <div className="hero__trust-number">₹2.5Cr+</div>
                            <div className="hero__trust-label">Revenue Generated</div>
                        </div>
                        <div className="hero__trust-divider"></div>
                        <div className="hero__trust-item">
                            <div className="hero__trust-number">100+</div>
                            <div className="hero__trust-label">Happy Clients</div>
                        </div>
                        <div className="hero__trust-divider"></div>
                        <div className="hero__trust-item">
                            <div className="hero__trust-number">10X</div>
                            <div className="hero__trust-label">Avg ROI Growth</div>
                        </div>
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
};

export default Hero;
