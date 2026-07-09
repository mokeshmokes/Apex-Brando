import { motion } from 'framer-motion';
import SectionTitle from '../ui/SectionTitle';
import './ConnectedSystem.css';

const ConnectedSystem = () => {
    const elements = ['Strategy', 'Content', 'Management', 'Automation', 'Performance Marketing'];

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
        hidden: { opacity: 0, scale: 0.9 },
        visible: {
            opacity: 1,
            scale: 1,
            transition: { duration: 0.4 },
        },
    };

    return (
        <section className="connected-system section-lg">
            <div className="container">
                <motion.div
                    className="connected-system__content"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-100px' }}
                    transition={{ duration: 0.6 }}
                >
                    <SectionTitle
                        subtitle="Complete System"
                        title="How the System Connects"
                    />

                    <motion.div
                        className="connected-system__formula"
                        variants={containerVariants}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: '-100px' }}
                    >
                        {elements.map((element, index) => (
                            <motion.div key={index} variants={itemVariants}>
                                <div className="connected-system__element">{element}</div>
                                {index < elements.length - 1 && (
                                    <span className="connected-system__operator">+</span>
                                )}
                            </motion.div>
                        ))}

                        <motion.div variants={itemVariants}>
                            <span className="connected-system__equals">=</span>
                        </motion.div>

                        <motion.div variants={itemVariants}>
                            <div className="connected-system__result">Connected Growth System</div>
                        </motion.div>
                    </motion.div>

                    <p className="connected-system__message">
                        Strategy without execution does not scale. Content without management loses
                        consistency. Engagement without lead capture loses opportunities. Paid
                        marketing without trust becomes harder to convert. Apex Brando connects the
                        complete system.
                    </p>
                </motion.div>
            </div>
        </section>
    );
};

export default ConnectedSystem;
