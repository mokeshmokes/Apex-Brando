import { motion } from 'framer-motion';
import SectionTitle from '../ui/SectionTitle';
import './ProcessIntro.css';

const ProcessIntro = () => {
    const flowSteps = [
        'Business Understanding',
        'Clear Goals',
        'Strategic Content',
        'Premium Execution',
        'Audience Engagement',
        'Lead Capture',
        'Conversion',
        'Scaling',
    ];

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.08,
            },
        },
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 10 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.4 },
        },
    };

    return (
        <section className="process-intro section-lg">
            <div className="container">
                <motion.div
                    className="process-intro__content"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-100px' }}
                    transition={{ duration: 0.6 }}
                >
                    <SectionTitle
                        subtitle="Why Process Matters"
                        title="Growth Requires a Connected System"
                    />

                    <p className="process-intro__text">
                        Growth does not come from random posts, isolated ads, or disconnected
                        marketing activities. Every stage must support the next. Apex Brando
                        follows one connected system from understanding your business to scaling
                        your sales.
                    </p>

                    <motion.div
                        className="process-intro__flow"
                        variants={containerVariants}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: '-100px' }}
                    >
                        {flowSteps.map((step, index) => (
                            <motion.div
                                key={index}
                                className="process-intro__flow-item"
                                variants={itemVariants}
                            >
                                {step}
                            </motion.div>
                        ))}
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
};

export default ProcessIntro;
