import { motion } from 'framer-motion';
import PortableText from '../common/PortableText';
import './NoLimitsSection.css';

const NoLimitsSection = ({ noLimitsMessage }) => {
    if (!noLimitsMessage || noLimitsMessage.length === 0) {
        return null;
    }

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
                    <h2>Strategy-Driven Output, Not Arbitrary Quotas</h2>
                    <div className="no-limits-text">
                        <PortableText value={noLimitsMessage} />
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default NoLimitsSection;
