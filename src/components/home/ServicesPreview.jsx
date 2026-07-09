import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { getFeaturedServices } from '../../data/services';
import { getIconComponent } from '../../utils/iconMap';
import SectionTitle from '../ui/SectionTitle';
import Button from '../ui/Button';
import './ServicesPreview.css';

const ServicesPreview = () => {
    const services = getFeaturedServices();

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.15,
                delayChildren: 0.1,
            },
        },
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 40, scale: 0.85 },
        visible: {
            opacity: 1,
            y: 0,
            scale: 1,
            transition: { type: "spring", stiffness: 100, damping: 10 },
        },
    };

    return (
        <section className="services-preview section-lg">
            <div className="container">
                <SectionTitle
                    subtitle="Our Services"
                    title="Everything You Need to Scale"
                    description="A complete suite of services designed to build authority, establish trust, and drive aggressive sales growth."
                />

                <motion.div
                    className="services-grid"
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: '-100px' }}
                >
                    {services.map((service) => {
                        const IconComponent = getIconComponent(service.iconName);

                        return (
                            <motion.div key={service._id} variants={itemVariants} whileHover={{ scale: 1.05, y: -10, zIndex: 10 }}>
                                <Link to={`/services/${service.slug}`} className="service-card">
                                    {service.imageUrl ? (
                                        <div className="service-card__image">
                                            <img
                                                src={service.imageUrl}
                                                alt={service.imageAlt || service.title}
                                            />
                                        </div>
                                    ) : (
                                        <div className="service-card__icon">
                                            <IconComponent size={32} />
                                        </div>
                                    )}
                                    <h3 className="service-card__title">{service.title}</h3>
                                    <p className="service-card__description">{service.shortDescription}</p>
                                    <div className="service-card__link">
                                        Learn More <ArrowRight size={18} />
                                    </div>
                                </Link>
                            </motion.div>
                        );
                    })}
                </motion.div>

                <motion.div
                    className="services-cta"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <Button to="/services" variant="primary" size="large">
                        View All Services
                    </Button>
                </motion.div>
            </div>
        </section>
    );
};

export default ServicesPreview;
