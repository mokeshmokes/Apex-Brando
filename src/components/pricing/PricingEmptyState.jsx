import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Package, ArrowRight, MessageCircle } from 'lucide-react';
import './PricingEmptyState.css';

const PricingEmptyState = () => {
    return (
        <section className="pricing-empty-state section">
            <div className="container">
                <motion.div
                    className="empty-state-card"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                >
                    <Package size={64} strokeWidth={1.5} />
                    <h2>Pricing Information Coming Soon</h2>
                    <p>
                        We're finalizing our package details and investment options.
                        In the meantime, let's discuss your goals and explore how
                        we can help your business grow.
                    </p>
                    <div className="empty-state-actions">
                        <Link to="/contact" className="btn btn-primary">
                            <MessageCircle size={20} />
                            Book a Strategy Call
                        </Link>
                        <Link to="/services" className="btn btn-secondary">
                            Explore Our Services
                            <ArrowRight size={20} />
                        </Link>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default PricingEmptyState;
