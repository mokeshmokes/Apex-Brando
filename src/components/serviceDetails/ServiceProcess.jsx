import { motion } from 'framer-motion';
import SectionTitle from '../ui/SectionTitle';
import './ServiceProcess.css';

const ServiceProcess = ({ process }) => {
    if (!process || process.length === 0) {
        return null;
    }

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.15,
            },
        },
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.5 },
        },
    };

    return (
        <section className="service-process section-lg">
            <div className="container">
                <SectionTitle subtitle="Process" title="How We Make It Happen" />

                <motion.div
                    className="service-process__steps"
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: '-100px' }}
                >
                    {process.map((step, index) => (
                        <motion.div key={index} className="process-step" variants={itemVariants}>
                            <div className="process-step__number">{index + 1}</div>
                            <div className="process-step__content">
                                <h3>{step.stepTitle}</h3>
                                {step.stepDescription && <p>{step.stepDescription}</p>}
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
};

export default ServiceProcess;
