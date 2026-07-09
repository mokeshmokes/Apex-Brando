import { motion } from 'framer-motion';
import PortableText from '../common/PortableText';
import './PackageDisplay.css';

const PackageDisplay = ({ packageData }) => {
    const { packageName, tagline, monthlyInvestment, currency, pricingNote, minimumCommitment } = packageData;

    return (
        <section className="package-display section">
            <div className="container">
                <motion.div
                    className="package-card"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <div className="package-header">
                        <h2>{packageName}</h2>
                        <p className="package-tagline">{tagline}</p>
                    </div>

                    <div className="package-price">
                        <span className="currency">{currency}</span>
                        <span className="amount">{monthlyInvestment.toLocaleString()}</span>
                        <span className="period">/month</span>
                    </div>

                    {minimumCommitment && (
                        <p className="minimum-commitment">
                            Minimum commitment: {minimumCommitment}
                        </p>
                    )}

                    {pricingNote && (
                        <p className="pricing-note">{pricingNote}</p>
                    )}
                </motion.div>
            </div>
        </section>
    );
};

export default PackageDisplay;
