import { motion } from 'framer-motion';
import PortableText from '../common/PortableText';
import './ValueBeforePrice.css';

const ValueBeforePrice = ({ valueProposition }) => {
    if (!valueProposition || valueProposition.length === 0) {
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
                        <PortableText value={valueProposition} />
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default ValueBeforePrice;
