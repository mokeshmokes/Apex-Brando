import { motion } from 'framer-motion';
import { X, Check } from 'lucide-react';
import SectionTitle from '../ui/SectionTitle';
import './WhyChoose.css';

const WhyChoose = () => {
    const comparison = {
        traditional: [
            'Fixed number of posts',
            'Generic content calendars',
            'Vanity metrics focus',
            'Disconnected marketing activities',
            'Deliverable-focused mindset',
        ],
        apexBrando: [
            'Goal-based content output',
            'Strategic founder positioning',
            'Trust-building content systems',
            'Organic and performance alignment',
            'ROI-focused growth strategy',
        ],
    };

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
        hidden: { opacity: 0, y: 20 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.5 },
        },
    };

    return (
        <section className="why-choose section-lg">
            <div className="container">
                <SectionTitle
                    subtitle="Why Choose Apex Brando"
                    title="A Different Approach to Growth"
                    description="We don't follow the traditional agency playbook. Here's what makes us different."
                />

                <motion.div
                    className="why-choose__grid"
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: '-100px' }}
                >
                    <motion.div className="why-choose__column why-choose__column--traditional" variants={itemVariants}>
                        <h3 className="why-choose__column-title">Traditional Approach</h3>
                        <ul className="why-choose__list">
                            {comparison.traditional.map((item, index) => (
                                <li key={index} className="why-choose__item why-choose__item--negative">
                                    <X size={20} className="why-choose__icon" />
                                    <span>{item}</span>
                                </li>
                            ))}
                        </ul>
                    </motion.div>

                    <motion.div className="why-choose__column why-choose__column--apex" variants={itemVariants}>
                        <h3 className="why-choose__column-title">Apex Brando Approach</h3>
                        <ul className="why-choose__list">
                            {comparison.apexBrando.map((item, index) => (
                                <li key={index} className="why-choose__item why-choose__item--positive">
                                    <Check size={20} className="why-choose__icon" />
                                    <span>{item}</span>
                                </li>
                            ))}
                        </ul>
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
};

export default WhyChoose;
