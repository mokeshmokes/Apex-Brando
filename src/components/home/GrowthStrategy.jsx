import { motion } from 'framer-motion';
import { Target, ShieldCheck, TrendingUp } from 'lucide-react';
import SectionTitle from '../ui/SectionTitle';
import { GROWTH_STAGES } from '../../utils/constants';
import './GrowthStrategy.css';

const GrowthStrategy = () => {
    const iconMap = {
        'target': Target,
        'shield-check': ShieldCheck,
        'trending-up': TrendingUp,
    };

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.3,
            },
        },
    };

    const itemVariants = {
        hidden: { opacity: 0, scale: 0.9 },
        visible: {
            opacity: 1,
            scale: 1,
            transition: { duration: 0.5 },
        },
    };

    return (
        <section className="growth-strategy section-lg">
            <div className="container">
                <SectionTitle
                    subtitle="The Apex Brando Method"
                    title="Our Three-Stage Growth Strategy"
                    description="A proven framework that transforms businesses from invisible to industry leaders. Each stage builds on the last to create unstoppable momentum."
                />

                <motion.div
                    className="growth-stages"
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: '-100px' }}
                >
                    {GROWTH_STAGES.map((stage) => {
                        const Icon = iconMap[stage.icon];
                        return (
                            <motion.div
                                key={stage.stage}
                                className="growth-stage"
                                variants={itemVariants}
                                whileHover={{ y: -10, transition: { duration: 0.3 } }}
                            >
                                <div className="growth-stage__header">
                                    <div className="growth-stage__number">
                                        Stage {stage.stage}
                                    </div>
                                    <div className="growth-stage__icon">
                                        {Icon && <Icon size={40} />}
                                    </div>
                                </div>
                                <h3 className="growth-stage__title">{stage.title}</h3>
                                <p className="growth-stage__description">{stage.description}</p>
                                <div className="growth-stage__arrow">→</div>
                            </motion.div>
                        );
                    })}
                </motion.div>

                <motion.div
                    className="growth-result"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.5 }}
                >
                    <div className="growth-result__content">
                        <h3 className="growth-result__title">
                            = Predictable, Scalable Growth
                        </h3>
                        <p className="growth-result__description">
                            This isn't theory. It's the exact system we've used to help 100+ businesses scale their revenue.
                        </p>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default GrowthStrategy;
