import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import SectionTitle from '../ui/SectionTitle';
import './Philosophy.css';

const Philosophy = () => {
    const principles = [
        {
            title: 'Authority Before Aggressive Selling',
            description: 'Build trust and positioning before pushing products.',
        },
        {
            title: 'Trust Before Conversion',
            description: 'Earn audience trust through value before asking for sales.',
        },
        {
            title: 'Strategy Before Content Volume',
            description: 'Quality and purpose matter more than quantity.',
        },
        {
            title: 'Consistency Without Rigid Limits',
            description: 'Create what the business needs, not what a package dictates.',
        },
        {
            title: 'ROI Over Vanity Metrics',
            description: 'Focus on business results, not just likes and followers.',
        },
        {
            title: 'Growth Over Checklists',
            description: 'Measure success by business outcomes, not deliverables.',
        },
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
        <section className="philosophy section-lg">
            <div className="container">
                <SectionTitle
                    subtitle="Our Philosophy"
                    title="Content Without Strategy Is Noise"
                    description="These core principles guide everything we do at Apex Brando."
                />

                <motion.div
                    className="philosophy__grid"
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: '-100px' }}
                >
                    {principles.map((principle, index) => (
                        <motion.div
                            key={index}
                            className="philosophy__card"
                            variants={itemVariants}
                        >
                            <div className="philosophy__icon">
                                <Check size={24} />
                            </div>
                            <div className="philosophy__content">
                                <h3 className="philosophy__title">{principle.title}</h3>
                                <p className="philosophy__description">{principle.description}</p>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
};

export default Philosophy;
