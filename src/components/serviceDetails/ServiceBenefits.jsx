import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import SectionTitle from '../ui/SectionTitle';
import './ServiceBenefits.css';

const ServiceBenefits = ({ benefits }) => {
    if (!benefits || benefits.length === 0) {
        return null;
    }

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
        hidden: { opacity: 0, y: 20 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.5 },
        },
    };

    return (
        <section className="service-benefits section-lg">
            <div className="container">
                <SectionTitle
                    subtitle="Benefits"
                    title="What You Gain From This Service"
                />

                <motion.div
                    className="service-benefits__grid"
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: '-100px' }}
                >
                    {benefits.map((benefit, index) => (
                        <motion.div key={index} className="benefit-card" variants={itemVariants}>
                            <div className="benefit-card__icon">
                                <Check size={24} strokeWidth={2.5} />
                            </div>
                            <div className="benefit-card__content">
                                <h3>{benefit.benefitTitle}</h3>
                                {benefit.benefitDescription && <p>{benefit.benefitDescription}</p>}
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
};

export default ServiceBenefits;
