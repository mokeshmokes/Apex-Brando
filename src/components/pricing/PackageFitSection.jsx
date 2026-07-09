import { motion } from 'framer-motion';
import { CheckCircle, XCircle } from 'lucide-react';
import './PackageFitSection.css';

const PackageFitSection = ({ idealFor, notIdealFor }) => {
    const hasIdealFor = idealFor && idealFor.length > 0;
    const hasNotIdealFor = notIdealFor && notIdealFor.length > 0;

    if (!hasIdealFor && !hasNotIdealFor) {
        return null;
    }

    return (
        <section className="package-fit-section section">
            <div className="container">
                <motion.div
                    className="fit-header"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <h2>Is This Package Right for You?</h2>
                    <p>Honest qualification to help you decide</p>
                </motion.div>

                <div className="fit-grid">
                    {hasIdealFor && (
                        <motion.div
                            className="fit-card ideal-for"
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: 0.2 }}
                        >
                            <div className="fit-card-header">
                                <CheckCircle size={32} />
                                <h3>Ideal For</h3>
                            </div>
                            <ul className="fit-list">
                                {idealFor.map((item, index) => (
                                    <li key={index}>
                                        <CheckCircle size={20} />
                                        <span>{item.clientType}</span>
                                    </li>
                                ))}
                            </ul>
                        </motion.div>
                    )}

                    {hasNotIdealFor && (
                        <motion.div
                            className="fit-card not-ideal-for"
                            initial={{ opacity: 0, x: 20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: 0.2 }}
                        >
                            <div className="fit-card-header">
                                <XCircle size={32} />
                                <h3>Not Ideal For</h3>
                            </div>
                            <ul className="fit-list">
                                {notIdealFor.map((item, index) => (
                                    <li key={index}>
                                        <XCircle size={20} />
                                        <span>{item.clientType}</span>
                                    </li>
                                ))}
                            </ul>
                        </motion.div>
                    )}
                </div>
            </div>
        </section>
    );
};

export default PackageFitSection;
