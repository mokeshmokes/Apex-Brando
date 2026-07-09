import { motion } from 'framer-motion';
import './MetricDisplay.css';

const MetricDisplay = ({ metrics, variant = 'default' }) => {
    if (!metrics || metrics.length === 0) {
        return null;
    }

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.5 },
        },
    };

    return (
        <div className={`metrics-display metrics-display--${variant}`}>
            {metrics.map((metric, index) => (
                <motion.div
                    key={index}
                    className="metric-item"
                    variants={itemVariants}
                >
                    <div className="metric-item__value">{metric.metricValue}</div>
                    <div className="metric-item__label">{metric.metricLabel}</div>
                    {metric.metricContext && (
                        <div className="metric-item__context">{metric.metricContext}</div>
                    )}
                </motion.div>
            ))}
        </div>
    );
};

export default MetricDisplay;
