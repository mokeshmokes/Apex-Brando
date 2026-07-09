import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import SectionTitle from '../ui/SectionTitle';
import Button from '../ui/Button';
import './WhyApexBrando.css';

const WhyApexBrando = () => {
    const reasons = [
        {
            title: 'ROI-Focused, Not Content-Focused',
            description: 'We don\'t limit you to "10 posts per month." If your business needs 30 pieces to hit your goals, we create 30. Your growth is our KPI.',
        },
        {
            title: 'Founder-Led Positioning',
            description: 'We put you in the spotlight. Personal brands build faster trust and command higher prices than faceless corporate accounts.',
        },
        {
            title: 'Complete Growth System',
            description: 'Not just video editing or social posts. We build the entire funnel: awareness → trust → conversion → scale.',
        },
        {
            title: 'Proven Track Record',
            description: '₹2.5Cr+ generated for clients. 100+ businesses scaled. Real results, not promises.',
        },
        {
            title: 'Strategic + Execution',
            description: 'Most agencies do one or the other. We do both. Strategy without execution is useless. Execution without strategy is expensive.',
        },
        {
            title: 'Data-Driven Optimization',
            description: 'We don\'t guess. Every piece of content is analyzed, tested, and optimized based on what drives actual business results.',
        },
    ];

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.15,
            },
        },
    };

    const itemVariants = {
        hidden: (i) => ({ opacity: 0, x: i % 2 === 0 ? -60 : 60, scale: 0.9 }),
        visible: {
            opacity: 1,
            x: 0,
            scale: 1,
            transition: { type: "spring", stiffness: 100, damping: 12 },
        },
    };

    return (
        <section className="why-apex section-lg">
            <div className="container">
                <SectionTitle
                    subtitle="Why Choose Us"
                    title="Why Apex Brando is Different"
                    description="We're not your typical agency. We build systems that scale businesses, not just create pretty content."
                />

                <div className="why-apex__content">
                    <motion.div
                        className="why-apex__reasons"
                        variants={containerVariants}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: '-100px' }}
                    >
                        {reasons.map((reason, index) => (
                            <motion.div
                                key={index}
                                className="why-reason"
                                custom={index}
                                variants={itemVariants}
                                whileHover={{ scale: 1.03, y: -5, boxShadow: "0 20px 40px rgba(0,0,0,0.2)" }}
                            >
                                <div className="why-reason__icon">
                                    <Check size={24} />
                                </div>
                                <div className="why-reason__content">
                                    <h3 className="why-reason__title">{reason.title}</h3>
                                    <p className="why-reason__description">{reason.description}</p>
                                </div>
                            </motion.div>
                        ))}
                    </motion.div>

                    <motion.div
                        className="why-apex__cta"
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <div className="why-apex__cta-content">
                            <h3 className="why-apex__cta-title">
                                Ready to experience the difference?
                            </h3>
                            <p className="why-apex__cta-description">
                                Let's build a growth system that actually works for your business.
                            </p>
                        </div>
                        <Button to="/contact" variant="primary" size="large">
                            Book Your Strategy Call
                        </Button>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default WhyApexBrando;
