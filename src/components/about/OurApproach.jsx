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
        },
        {
            number: '02',
            icon: ShieldCheck,
            title: 'Establish Unshakable Trust',
            description: 'Build relationships through consistent, valuable content that solves real problems.',
        },
        {
            number: '03',
            icon: TrendingUp,
            title: 'Drive Sales & Scaling',
            description: 'Convert your audience into customers through proven strategies and performance marketing.',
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

    const itemVariants = {
        hidden: { opacity: 0, x: -30 },
        visible: {
            opacity: 1,
            x: 0,
            transition: { duration: 0.6 },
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
                    {stages.map((stage, index) => (
                        <motion.div
                            key={index}
                            className="our-approach__stage"
                            variants={itemVariants}
                        >
                            <div className="our-approach__number">{stage.number}</div>
                            <div className="our-approach__icon">
                                <stage.icon size={32} />
                            </div>
                            <h3 className="our-approach__title">{stage.title}</h3>
                            <p className="our-approach__description">{stage.description}</p>
                        </motion.div>
                    ))}
                </motion.div>

                <motion.div
                    className="our-approach__cta"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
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
