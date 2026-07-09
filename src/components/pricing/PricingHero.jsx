import { motion } from 'framer-motion';
import './PricingHero.css';

const PricingHero = () => {
    return (
        <section className="pricing-hero">
            <div className="container">
                <motion.div
                    className="pricing-hero-content"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                >
                    <span className="section-label">INVESTMENT & PACKAGES</span>
                    <h1>Growth Systems, Not One-Time Costs</h1>
                    <p className="pricing-hero-description">
                        This isn't about buying posts. It's about investing in a complete growth system
                        designed around your business goals—with strategy, execution, and measurable outcomes.
                    </p>
                </motion.div>
            </div>
        </section>
    );
};

export default PricingHero;
