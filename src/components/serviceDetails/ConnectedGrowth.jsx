import { motion } from 'framer-motion';
import SectionTitle from '../ui/SectionTitle';
import Button from '../ui/Button';
import './ConnectedGrowth.css';

const ConnectedGrowth = () => {
    return (
        <section className="connected-growth section-lg">
            <div className="container">
                <motion.div
                    className="connected-growth__content"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-100px' }}
                    transition={{ duration: 0.6 }}
                >
                    <SectionTitle
                        subtitle="Complete System"
                        title="Part of a Connected Growth Strategy"
                    />
                    <p className="connected-growth__text">
                        This service works as part of the complete Apex Brando growth system.
                        Every service is strategically designed to build authority, establish trust,
                        and drive scalable business growth.
                    </p>

                    <div className="connected-growth__cta">
                        <Button to="/services" variant="outline" size="large">
                            Explore All Services
                        </Button>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default ConnectedGrowth;
