import { motion } from 'framer-motion';
import { AlertCircle } from 'lucide-react';
import SectionTitle from '../ui/SectionTitle';
import './ServiceProblem.css';

const ServiceProblem = ({ problem }) => {
    if (!problem) {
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
                        title={problem.title || "What's Holding Your Business Back"}
                        icon={AlertCircle}
                    />
                    <div className="service-problem__text">
                        {problem.description && <p>{problem.description}</p>}
                        {problem.painPoints && problem.painPoints.length > 0 && (
                            <ul className="service-problem__pain-points">
                                {problem.painPoints.map((point, index) => (
                                    <li key={index}>
                                        <AlertCircle size={20} />
                                        <span>{point}</span>
                                    </li>
                                ))}
                            </ul>
                        )}
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default ServiceProblem;
