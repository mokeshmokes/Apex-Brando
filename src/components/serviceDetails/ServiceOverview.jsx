import { motion } from 'framer-motion';
import SectionTitle from '../ui/SectionTitle';
import PortableText from '../common/PortableText';
import './ServiceOverview.css';

const ServiceOverview = ({ overview }) => {
    if (!overview || overview.length === 0) {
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
                    <SectionTitle subtitle="Overview" title="What This Service Delivers" />
                    <div className="service-overview__text">
                        <PortableText value={overview} />
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default ServiceOverview;
