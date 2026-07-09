import { motion } from 'framer-motion';
import SectionTitle from '../ui/SectionTitle';
import './ServiceOverview.css';

const ServiceOverview = ({ overview }) => {
    if (!overview) {
        return null;
    }

    return (
        <section className="service-overview section-lg">
            <div className="container">
                <motion.div
                    className="service-overview__content"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-100px' }}
                    transition={{ duration: 0.6 }}
                >
                    <SectionTitle subtitle="Overview" title={overview.title || "What This Service Delivers"} />
                    <div className="service-overview__text">
                        {overview.description && <p>{overview.description}</p>}
                        {overview.keyPoints && overview.keyPoints.length > 0 && (
                            <ul className="service-overview__key-points">
                                {overview.keyPoints.map((point, index) => (
                                    <li key={index}>{point}</li>
                                ))}
                            </ul>
                        )}
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default ServiceOverview;
