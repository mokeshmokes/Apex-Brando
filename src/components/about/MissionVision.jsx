import { motion } from 'framer-motion';
import { Target, Eye } from 'lucide-react';
import './MissionVision.css';

const MissionVision = () => {
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.3,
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

    return (
        <section className="mission-vision section-lg">
            <div className="container">
                <motion.div
                    className="mission-vision__grid"
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: '-100px' }}
                >
                    <motion.div 
                        className="mission-vision__card" 
                        variants={cardLeftVariants}
                        whileHover={{ y: -15, scale: 1.02, rotateY: 5 }}
                    >
                        <div className="mission-vision__icon">
                            <Target size={40} strokeWidth={1.5} />
                        </div>
                        <h2 className="mission-vision__title">Our Mission</h2>
                        <p className="mission-vision__text">
                            Help confident businesses build authority, earn audience trust, convert
                            attention into customers, and scale through strategic content and performance
                            marketing.
                        </p>
                    </motion.div>

                    <motion.div 
                        className="mission-vision__card" 
                        variants={cardRightVariants}
                        whileHover={{ y: -15, scale: 1.02, rotateY: -5 }}
                    >
                        <div className="mission-vision__icon">
                            <Eye size={40} strokeWidth={1.5} />
                        </div>
                        <h2 className="mission-vision__title">Our Vision</h2>
                        <p className="mission-vision__text">
                            Build growth systems where content is not treated as a checklist of posts
                            but as a measurable business asset that drives real results.
                        </p>
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
};

export default MissionVision;
