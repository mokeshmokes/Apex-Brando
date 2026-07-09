import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, MessageCircle } from 'lucide-react';
import './PricingCTA.css';

const PricingCTA = () => {
    return (
        <section className="pricing-cta section">
            <div className="container">
                <motion.div
                    className="pricing-cta-content"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <h2>Ready to Build Your Growth System?</h2>
                    <p>
                        Let's discuss your business goals and see if this investment aligns
                        with where you want to go.
                    </p>
                    <div className="cta-buttons">
                        <Link to="/contact" className="btn btn-primary">
                            <MessageCircle size={20} />
                            Book a Strategy Call
                        </Link>
                        <Link to="/about" className="btn btn-secondary">
                            Learn More About Us
                            <ArrowRight size={20} />
                        </Link>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default PricingCTA;
