import { motion } from 'framer-motion';
import Button from '../ui/Button';
import './ProcessCTA.css';

const ProcessCTA = () => {
    return (
        <section className="process-cta section-lg">
            <div className="container">
                <motion.div
                    className="process-cta__content"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-100px' }}
                    transition={{ duration: 0.6 }}
                >
                    <h2 className="process-cta__title">
                        Ready to Build a Growth System Around Your Business?
                    </h2>
                    <p className="process-cta__text">
                        If you are confident in your product or service, Apex Brando can help build
                        the system designed to scale it. Book a strategy call to discover how this
                        eight-step process applies to your business.
                    </p>

                    <div className="process-cta__buttons">
                        <Button to="/contact" size="large">
                            Book a Strategy Call
                        </Button>
                        <Button to="/services" variant="outline" size="large">
                            Explore Our Services
                        </Button>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default ProcessCTA;
