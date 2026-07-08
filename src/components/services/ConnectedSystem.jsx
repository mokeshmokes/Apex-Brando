import { motion } from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import SectionTitle from '../ui/SectionTitle';
import './ConnectedSystem.css';

const ConnectedSystem = () => {
    const stages = [
        { title: 'Strategy', description: 'Plan the growth roadmap' },
        { title: 'Production', description: 'Create high-quality content' },
        { title: 'Editing', description: 'Polish for maximum impact' },
        { title: 'Management', description: 'Consistent account presence' },
        { title: 'Automation', description: 'Scale conversations efficiently' },
        { title: 'Performance Marketing', description: 'Amplify with paid strategies' },
        { title: 'Growth', description: 'Predictable, scalable results' },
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
        hidden: { opacity: 0, x: -20 },
        visible: {
            opacity: 1,
            x: 0,
            transition: { duration: 0.5 },
        },
    };

    return (
        <section className="connected-system section-lg">
            <div className="container">
                <SectionTitle
                    subtitle="Connected Growth System"
                    title="Services That Work Together"
                    description="Each service supports the next stage. This isn't a collection of isolated tasks—it's a complete growth engine."
                />

                <motion.div
                    className="connected-system__flow"
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: '-100px' }}
                >
                    {stages.map((stage, index) => (
                        <motion.div
                            key={index}
                            className={`connected-system__stage ${index === stages.length - 1 ? 'connected-system__stage--final' : ''
                                }`}
                            variants={itemVariants}
                        >
                            <div className="connected-system__content">
                                <h3 className="connected-system__title">{stage.title}</h3>
                                <p className="connected-system__description">{stage.description}</p>
                            </div>
                            {index < stages.length - 1 && (
                                <div className="connected-system__arrow">
                                    <ArrowDown size={24} />
                                </div>
                            )}
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
};

export default ConnectedSystem;
