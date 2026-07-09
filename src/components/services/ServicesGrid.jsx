import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { servicesData } from '../../utils/servicesData';
import SectionTitle from '../ui/SectionTitle';
import './ServicesGrid.css';

const ServicesGrid = () => {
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

    const services = Object.entries(servicesData).map(([slug, data]) => ({
        slug,
        ...data
    }));

    return (
        <section className="services-grid section-lg">
            <div className="container">
                <SectionTitle
                    subtitle="Our Services"
                    title="Complete Growth Solutions"
                    description="Strategic services designed to build authority, establish trust, and drive scalable growth."
                />

                <motion.div
                    className="services-grid__container"
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: '-100px' }}
                >
                    {services.map((service) => {
                        const IconComponent = service.icon;

                        return (
                            <motion.div key={service.slug} variants={itemVariants}>
                                <Link
                                    to={`/services/${service.slug}`}
                                    className="service-card"
                                >
                                    <div className="service-card__icon">
                                        <IconComponent size={40} />
                                    </div>

                                    <h3 className="service-card__title">{service.title}</h3>
                                    <p className="service-card__description">
                                        {service.description}
                                    </p>

                                    <div className="service-card__cta">
                                        Explore Service <ArrowRight size={18} className="service-card__arrow" />
                                    </div>
                                </Link>
                            </motion.div>
                        );
                    })}
                </motion.div>
            </div>
        </section>
    );
};

export default ServicesGrid;
