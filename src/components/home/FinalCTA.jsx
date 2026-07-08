import { motion } from 'framer-motion';
import { Phone, ArrowRight } from 'lucide-react';
import Button from '../ui/Button';
import { CTA } from '../../utils/constants';
import './FinalCTA.css';

const FinalCTA = () => {
    return (
        <section className="final-cta section-lg">
            <div className="container">
                <motion.div
                    className="final-cta__card"
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7 }}
                >
                    <div className="final-cta__content">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: 0.2 }}
                        >
                            <p className="final-cta__label">Ready to Scale?</p>
                            <h2 className="final-cta__title">
                                Let's Build Your 10X Growth System
                            </h2>
                            <p className="final-cta__description">
                                Book a free strategy call. We'll analyze your business, identify growth opportunities, and show you exactly how we can scale your revenue.
                            </p>
                        </motion.div>

                        <motion.div
                            className="final-cta__actions"
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: 0.4 }}
                        >
                            <Button
                                to="/contact"
                                variant="primary"
                                size="large"
                                icon={Phone}
                            >
                                {CTA.primary}
                            </Button>
                            <Button
                                to="/process"
                                variant="outline"
                                size="large"
                                icon={ArrowRight}
                            >
                                See Our Process
                            </Button>
                        </motion.div>

                        <motion.div
                            className="final-cta__trust"
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: 0.6 }}
                        >
                            <div className="final-cta__trust-item">
                                <span className="final-cta__trust-icon">✓</span>
                                <span>No long-term contracts</span>
                            </div>
                            <div className="final-cta__trust-item">
                                <span className="final-cta__trust-icon">✓</span>
                                <span>Results-driven approach</span>
                            </div>
                            <div className="final-cta__trust-item">
                                <span className="final-cta__trust-icon">✓</span>
                                <span>100% transparent reporting</span>
                            </div>
                        </motion.div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default FinalCTA;
