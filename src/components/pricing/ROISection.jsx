import { motion } from 'framer-motion';
import PortableText from '../common/PortableText';
import './ROISection.css';

const ROISection = ({ roiMessaging }) => {
    if (!roiMessaging || roiMessaging.length === 0) {
        return null;
    }

    return (
        <section className="roi-section section">
            <div className="container">
                <motion.div
                    className="roi-content"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <h2>Return on Investment</h2>
                    <div className="roi-text">
                        <PortableText value={roiMessaging} />
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default ROISection;
