import { motion } from 'framer-motion';
import { Phone } from 'lucide-react';
import Button from '../ui/Button';
import './AboutFinalCTA.css';

const AboutFinalCTA = () => {
    return (
        <section className="about-final-cta section-lg">
            <div className="container">
                <motion.div
                    className="about-final-cta__card"
                    initial={{ opacity: 0, y: 40, scale: 0.95 }}
                    whileInView={{ opacity: 1, y: 0, scale: 1 }}
                    viewport={{ once: true, margin: '-50px' }}
                    transition={{ duration: 0.8, type: 'spring', bounce: 0.4 }}
                >
                    <div className="about-final-cta__content">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: 0.2 }}
                        >
                            <h2 className="about-final-cta__title">
                                You Have the Value.{' '}
                                <span className="text-gradient">Let's Build the System to Scale It.</span>
                            </h2>
                            <p className="about-final-cta__description">
                                If you're confident in your product or service, you shouldn't struggle
                                with growth. Let's create a strategic system that transforms your expertise
                                into predictable, scalable revenue.
                            </p>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 20, scale: 0.9 }}
                            whileInView={{ opacity: 1, y: 0, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: 0.4, type: 'spring', bounce: 0.5 }}
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            <Button
                                to="/contact"
                                variant="primary"
                                size="large"
                                icon={Phone}
                            >
                                Book a Strategy Call
                            </Button>
                        </motion.div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default AboutFinalCTA;
