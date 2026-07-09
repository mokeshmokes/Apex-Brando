import { motion } from 'framer-motion';
import { AlertCircle, TrendingDown, Clock, DollarSign } from 'lucide-react';
import SectionTitle from '../ui/SectionTitle';
import './ProblemSection.css';

const ProblemSection = () => {
    const problems = [
        {
            icon: TrendingDown,
            title: 'Inconsistent Content',
            description: 'Posting randomly without a strategy leads to zero engagement and wasted effort.',
        },
        {
            icon: Clock,
            title: 'No Time to Scale',
            description: 'You\'re busy running your business. Who has time to master social media marketing?',
        },
        {
            icon: DollarSign,
            title: 'Ad Spend Without ROI',
            description: 'Throwing money at ads without a proven system burns cash and kills growth.',
        },
        {
            icon: AlertCircle,
            title: 'Low Visibility',
            description: 'Your competitors are getting all the attention while your brand stays invisible.',
        },
    ];

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.2,
                delayChildren: 0.1,
            },
        },
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 40, scale: 0.8 },
        visible: {
            opacity: 1,
            y: 0,
            scale: 1,
            transition: { type: "spring", stiffness: 120, damping: 12 },
        },
    };

    return (
        <section className="problem-section section">
            <div className="container">
                <SectionTitle
                    subtitle="The Problem"
                    title="Scaling Your Business Shouldn't Be This Hard"
                    description="Most businesses struggle with social media marketing because they lack a proven system. Random posts, inconsistent content, and wasted ad budgets lead nowhere."
                />

                <motion.div
                    className="problem-grid"
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: '-100px' }}
                >
                    {problems.map((problem, index) => (
                        <motion.div
                            key={index}
                            className="problem-card"
                            variants={itemVariants}
                            whileHover={{ scale: 1.05, y: -10, rotate: [-1, 1, 0], transition: { duration: 0.3 } }}
                        >
                            <div className="problem-card__icon">
                                <problem.icon size={32} />
                            </div>
                            <h3 className="problem-card__title">{problem.title}</h3>
                            <p className="problem-card__description">{problem.description}</p>
                        </motion.div>
                    ))}
                </motion.div>

                <motion.div
                    className="problem-solution"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                >
                    <h3 className="problem-solution__title">
                        But here's the truth:{' '}
                        <span className="text-gradient">
                            You have the value. You just need the system to scale it.
                        </span>
                    </h3>
                </motion.div>
            </div>
        </section>
    );
};

export default ProblemSection;
