import { motion } from 'framer-motion';
import SectionTitle from '../ui/SectionTitle';
import ProcessStep from './ProcessStep';
import { processSteps } from '../../utils/processData';
import './ProcessTimeline.css';

const ProcessTimeline = () => {
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.2,
            },
        },
    };

    return (
        <section className="process-timeline section-lg" id="process-timeline">
            <div className="container">
                <SectionTitle
                    subtitle="The Journey"
                    title="Complete 8-Step Growth System"
                    description="Every step is designed to support the next, creating one connected path from business understanding to scalable growth."
                />

                <div className="process-timeline__container">
                    <div className="process-timeline__line" aria-hidden="true" />

                    <motion.div
                        className="process-timeline__steps"
                        variants={containerVariants}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: '-200px' }}
                    >
                        {processSteps.map((step, index) => (
                            <ProcessStep
                                key={index}
                                step={step}
                                index={index}
                                isAlternate={index % 2 !== 0}
                            />
                        ))}
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default ProcessTimeline;
