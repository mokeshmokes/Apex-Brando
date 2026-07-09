import { motion } from 'framer-motion';
import { CheckCircle } from 'lucide-react';
import SectionTitle from '../ui/SectionTitle';
import PortableText from '../common/PortableText';
import './ServiceSolution.css';

const ServiceSolution = ({ solution }) => {
    if (!solution || solution.length === 0) {
        return null;
    }

    return (
        <section className="service-solution section-lg">
            <div className="container">
                <motion.div
                    className="service-solution__content"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-100px' }}
                    transition={{ duration: 0.6 }}
                >
                    <SectionTitle
                        subtitle="The Solution"
                        title="How Apex Brando Drives Results"
                        icon={CheckCircle}
                    />
                    <div className="service-solution__text">
                        <PortableText value={solution} />
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default ServiceSolution;
