import { motion } from 'framer-motion';
import './NoLimitsSection.css';

const NoLimitsSection = ({ noLimitsMessage }) => {
    // This section is shown by default now
    return (
        <section className="no-limits-section section">
            <div className="container">
                <motion.div
                    className="no-limits-content"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <h2>Unlimited Requests, Unlimited Revisions</h2>
                    <div className="no-limits-text">
                        <p>Submit as many design requests as you need. We work on them one at a time, delivering each within 1-2 business days. No hourly rates, no surprise invoices—just predictable monthly billing.</p>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default NoLimitsSection;
