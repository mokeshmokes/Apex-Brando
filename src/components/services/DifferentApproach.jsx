import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import SectionTitle from '../ui/SectionTitle';
import './DifferentApproach.css';

const DifferentApproach = () => {
    const principles = [
        'Strategy before volume',
        'Quality and consistency over rigid limits',
        'Authority and trust building',
        'Organic and performance marketing alignment',
        'ROI-focused execution, not deliverable checklists',
    ];

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1,
            },
        },
    };

    const itemVariants = {
        hidden: { opacity: 0, x: -20 },
        visible: {
            opacity: 1,
            x: 0,
            transition: { duration: 0.5 },
        },
    };

    return (
        <section className="different-approach section-lg">
            <div className="container">
                <SectionTitle
                    subtitle="A Different Approach"
                    title="Built Around Your Business Goals"
                    description="We don't sell disconnected tasks or rigid content limits. Every service is part of a strategic system designed to drive real business results."
                />

                <motion.div
                    className="different-approach__content"
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: '-100px' }}
                >
                    {principles.map((principle, index) => (
                        <motion.div
                            key={index}
                            className="different-approach__item"
                            variants={itemVariants}
                        >
                            <div className="different-approach__icon">
                                <Check size={24} />
                            </div>
                            <p className="different-approach__text">{principle}</p>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
};

export default DifferentApproach;
