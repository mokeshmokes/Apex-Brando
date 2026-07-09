import { motion } from 'framer-motion';
import './PackageDisplay.css';

const PackageDisplay = ({ packageData }) => {
    if (!packageData) return null;

    const { title, subtitle, monthlyPrice, priceNote } = packageData;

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
                        <h2>{title}</h2>
                        {subtitle && <p className="package-tagline">{subtitle}</p>}
                    </div>

                    <div className="package-price">
                        <span className="currency">$</span>
                        <span className="amount">{monthlyPrice.toLocaleString()}</span>
                        <span className="period">/month</span>
                    </div>

                    {priceNote && (
                        <p className="pricing-note">{priceNote}</p>
                    )}
                </motion.div>
            </div>
        </section>
    );
};

export default PackageDisplay;
