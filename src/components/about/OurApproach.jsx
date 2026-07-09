import { motion } from 'framer-motion';
import { Target, ShieldCheck, TrendingUp, ArrowRight } from 'lucide-react';
import SectionTitle from '../ui/SectionTitle';
import Button from '../ui/Button';
import './OurApproach.css';

const OurApproach = () => {
    const stages = [
        {
            number: '01',
            icon: Target,
            title: 'Build Authority & Awareness',
            description: 'Position you as the expert. Create content that establishes credibility and market presence.',
            rotateY: 15
        },
        {
            number: '02',
            icon: ShieldCheck,
            title: 'Establish Unshakable Trust',
            description: 'Build relationships through consistent, valuable content that solves real problems.',
            rotateY: 0
        },
        {
            number: '03',
            icon: TrendingUp,
            title: 'Drive Sales & Scaling',
            description: 'Convert your audience into customers through proven strategies and performance marketing.',
            rotateY: -15
        },
    ];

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
        <section className="our-approach section-lg">
            <div className="container">
                <SectionTitle
                    subtitle="Our Approach"
                    title="The Three-Stage Growth Philosophy"
                    description="A proven framework that transforms businesses from invisible to industry leaders."
                />

                <motion.div
                    className="our-approach__stages"
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: '-100px' }}
                >
                    {stages.map((stage, index) => {
                        const itemVariants = {
                            hidden: { opacity: 0, y: 50, rotateY: stage.rotateY },
                            visible: {
                                opacity: 1,
                                y: 0,
                                rotateY: 0,
                                transition: { duration: 0.8, type: "spring", bounce: 0.4 },
                            },
                        };

                        return (
                            <motion.div
                                key={index}
                                className="our-approach__stage"
                                variants={itemVariants}
                                whileHover={{ y: -15, scale: 1.02, rotateY: stage.rotateY * -0.5 }}
                            >
                                <div className="our-approach__number">{stage.number}</div>
                                <div className="our-approach__icon">
                                    <stage.icon size={36} strokeWidth={1.5} />
                                </div>
                                <h3 className="our-approach__title">{stage.title}</h3>
                                <p className="our-approach__description">{stage.description}</p>
                            </motion.div>
                        );
                    })}
                </motion.div>

                <motion.div
                    className="our-approach__cta"
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, type: "spring" }}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                >
                    <Button
                        to="/process"
                        variant="primary"
                        size="large"
                        icon={ArrowRight}
                    >
                        Explore Our Full Process
                    </Button>
                </motion.div>
            </div>
        </section>
    );
};

export default OurApproach;
