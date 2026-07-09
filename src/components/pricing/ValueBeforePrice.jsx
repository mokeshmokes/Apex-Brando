import { motion } from 'framer-motion';
import './ValueBeforePrice.css';

const ValueBeforePrice = ({ valueProposition }) => {
    if (!valueProposition) {
        return null;
    }

    return (
        <section className="value-before-price section">
            <div className="container">
                <motion.div
                    className="value-content"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <h2>Why This Investment Makes Sense</h2>
                    <div className="value-text">
                        {typeof valueProposition === 'string' ? (
                            <p>{valueProposition}</p>
                        ) : (
                            <p>Get unlimited design and branding services at a fraction of the cost of hiring full-time.</p>
                        )}
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default ValueBeforePrice;
