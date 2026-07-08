import { motion } from 'framer-motion';
import { Phone } from 'lucide-react';
import Button from '../ui/Button';
import './ServicesFinalCTA.css';

const ServicesFinalCTA = () => {
    return (
        <section className="services-final-cta section-lg">
            <div className="container">
                <motion.div
                    className="services-final-cta__card"
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7 }}
                >
                    <div className="services-final-cta__content">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: 0.2 }}
                        >
                            <h2 className="services-final-cta__title">
                                Not Sure Which Service Your Business Needs First?
                            </h2>
                            <p className="services-final-cta__description">
                                Every business is different. Let's discuss your goals, challenges, and
                                current stage. We'll create a custom strategy that combines the right
                                services to drive your growth.
                            </p>
                        </motion.div>

                        <motion.div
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
                                Book a Strategy Call
                            </Button>
                        </motion.div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default ServicesFinalCTA;
