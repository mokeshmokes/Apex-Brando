import { motion } from 'framer-motion';
import { getPackageIcon } from '../../utils/packageIconMap';
import './PackageFeature.css';

const PackageFeature = ({ feature, index }) => {
    const Icon = getPackageIcon(feature.iconName);

    return (
        <motion.div
            className="package-feature-item"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
        >
            <div className="feature-icon">
                <Icon size={28} />
            </div>
            <div className="feature-content">
                <h4>{feature.featureName}</h4>
                {feature.featureDescription && (
                    <p>{feature.featureDescription}</p>
                )}
            </div>
        </motion.div>
    );
};

export default PackageFeature;
