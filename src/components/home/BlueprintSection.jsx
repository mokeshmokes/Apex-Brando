import { motion } from 'framer-motion';
import { Target, Users, TrendingUp, Zap } from 'lucide-react';
import SectionTitle from '../ui/SectionTitle';
import './BlueprintSection.css';

const BlueprintSection = () => {
    const blueprintSteps = [
        {
            icon: Target,
            number: '01',
            title: 'Strategic Foundation',
            description: 'Deep dive into your business, audience, and goals. We create a custom roadmap designed for your specific market.',
        },
        {
            icon: Users,
            number: '02',
            title: 'Authority Building',
            description: 'Position you as the expert. High-quality content that educates, engages, and builds unshakable trust.',
        },
        {
            icon: TrendingUp,
            number: '03',
            title: 'Conversion Engine',
            description: 'Turn followers into customers. Proven systems that convert your audience into predictable revenue.',
        },
        {
            icon: Zap,
            number: '04',
            title: 'Scale & Optimize',
            description: 'Amplify what works. Data-driven optimization and paid strategies to 10X your growth.',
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
        <section className="blueprint-section section-lg">
            <div className="container">
                <SectionTitle
                    subtitle="The 10X Revenue Blueprint"
                    title="A Proven System to Scale Your Business"
                    description="We don't just create content. We build complete growth systems that turn your expertise into predictable, scalable revenue."
                />

                <motion.div
                    className="blueprint-steps"
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: '-100px' }}
                >
                    {blueprintSteps.map((step, index) => (
                        <motion.div
                            key={index}
                            className="blueprint-step"
                            variants={itemVariants}
                        >
                            <div className="blueprint-step__number">{step.number}</div>
                            <div className="blueprint-step__content">
                                <div className="blueprint-step__icon">
                                    <step.icon size={28} />
                                </div>
                                <h3 className="blueprint-step__title">{step.title}</h3>
                                <p className="blueprint-step__description">{step.description}</p>
                            </div>
                            {index < blueprintSteps.length - 1 && (
                                <div className="blueprint-step__connector"></div>
                            )}
                        </motion.div>
                    ))}
                </motion.div>

                <motion.div
                    className="blueprint-cta"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <h3 className="blueprint-cta__title">
                        Ready to implement the blueprint?
                    </h3>
                    <p className="blueprint-cta__description">
                        Book a free strategy call and discover how we can 10X your revenue.
                    </p>
                </motion.div>
            </div>
        </section>
    );
};

export default BlueprintSection;
