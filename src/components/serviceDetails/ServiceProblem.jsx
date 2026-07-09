import { motion } from 'framer-motion';
import { AlertCircle } from 'lucide-react';
import SectionTitle from '../ui/SectionTitle';
import PortableText from '../common/PortableText';
import './ServiceProblem.css';

const ServiceProblem = ({ problem }) => {
    if (!problem || problem.length === 0) {
        return null;
    }

    return (
        <section className="service-problem section-lg">
            <div className="container">
                <motion.div
                    className="service-problem__content"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-100px' }}
                    transition={{ duration: 0.6 }}
                >
                    <SectionTitle
                        subtitle="The Problem"
                        title="What's Holding Your Business Back"
                        icon={AlertCircle}
                    />
                    <div className="service-problem__text">
                        <PortableText value={problem} />
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default ServiceProblem;
