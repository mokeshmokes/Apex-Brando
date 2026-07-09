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
                staggerChildren: 0.2,
            },
        },
    };

    const cardLeftVariants = {
        hidden: { opacity: 0, x: -50, rotateY: -15 },
        visible: {
            opacity: 1,
            x: 0,
            rotateY: 0,
            transition: { duration: 0.8, type: "spring", bounce: 0.4 },
        },
    };

    const cardRightVariants = {
        hidden: { opacity: 0, x: 50, rotateY: 15 },
        visible: {
            opacity: 1,
            x: 0,
            rotateY: 0,
            transition: { duration: 0.8, type: "spring", bounce: 0.4 },
        },
    };

    const listContainerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.15,
                delayChildren: 0.4
            }
        }
    };

    const listItemVariants = {
        hidden: { opacity: 0, x: -20 },
        visible: {
            opacity: 1, x: 0,
            transition: { type: "spring", stiffness: 100 }
        }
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
                    <motion.div 
                        className="why-choose__column why-choose__column--traditional" 
                        variants={cardLeftVariants}
                        whileHover={{ y: -10 }}
                    >
                        <h3 className="why-choose__column-title">Traditional Approach</h3>
                        <motion.ul 
                            className="why-choose__list"
                            variants={listContainerVariants}
                            initial="hidden"
                            animate="visible"
                        >
                            {comparison.traditional.map((item, index) => (
                                <motion.li key={index} className="why-choose__item why-choose__item--negative" variants={listItemVariants}>
                                    <X size={20} className="why-choose__icon" />
                                    <span>{item}</span>
                                </motion.li>
                            ))}
                        </motion.ul>
                    </motion.div>

                    <motion.div 
                        className="why-choose__column why-choose__column--apex" 
                        variants={cardRightVariants}
                        whileHover={{ y: -10 }}
                    >
                        <h3 className="why-choose__column-title">Apex Brando Approach</h3>
                        <motion.ul 
                            className="why-choose__list"
                            variants={listContainerVariants}
                            initial="hidden"
                            animate="visible"
                        >
                            {comparison.apexBrando.map((item, index) => (
                                <motion.li key={index} className="why-choose__item why-choose__item--positive" variants={listItemVariants}>
                                    <Check size={20} className="why-choose__icon" />
                                    <span>{item}</span>
                                </motion.li>
                            ))}
                        </motion.ul>
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
};

export default WhyChoose;
