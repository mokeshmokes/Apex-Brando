import { motion } from 'framer-motion';
import PackageFeature from './PackageFeature';
import './PackageFeaturesGrid.css';

const PackageFeaturesGrid = ({ features }) => {
    if (!features || features.length === 0) {
        return null;
    }

    return (
        <section className="package-features-grid section">
            <div className="container">
                <motion.div
                    className="features-header"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <h2>What's Included</h2>
                    <p>Everything you need for sustainable social media growth</p>
                </motion.div>

                <div className="features-grid">
                    {features.map((feature, index) => (
                        <PackageFeature
                            key={index}
                            feature={feature}
                            index={index}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default PackageFeaturesGrid;
