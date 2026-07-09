import { motion } from 'framer-motion';
import { CheckCircle } from 'lucide-react';
import SectionTitle from '../ui/SectionTitle';
import './ServiceSolution.css';

const ServiceSolution = ({ solution }) => {
    if (!solution) {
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
                        title={solution.title || "How Apex Brando Drives Results"}
                        icon={CheckCircle}
                    />
                    <div className="service-solution__text">
                        {solution.description && <p>{solution.description}</p>}
                        {solution.benefits && solution.benefits.length > 0 && (
                            <ul className="service-solution__benefits">
                                {solution.benefits.map((benefit, index) => (
                                    <li key={index}>
                                        <CheckCircle size={20} />
                                        <span>{benefit}</span>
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

export default ServiceSolution;
