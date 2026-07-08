import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, AlertCircle, Loader2 } from 'lucide-react';
import { client } from '../../lib/sanity/client';
import { servicesQuery } from '../../lib/sanity/queries';
import { getIconComponent } from '../../lib/sanity/iconMap';
import SectionTitle from '../ui/SectionTitle';
import './ServicesGrid.css';

const ServicesGrid = () => {
    const [services, setServices] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchServices = async () => {
            try {
                setLoading(true);
                setError(null);
                const data = await client.fetch(servicesQuery);
                setServices(data);
            } catch (err) {
                console.error('Error fetching services:', err);
                setError('Unable to load services. Please try again later.');
            } finally {
                setLoading(false);
            }
        };

        fetchServices();
    }, []);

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

    // Loading State
    if (loading) {
        return (
            <section className="services-grid section-lg">
                <div className="container">
                    <SectionTitle
                        subtitle="Our Services"
                        title="Complete Growth Solutions"
                        description="Strategic services designed to build authority, establish trust, and drive scalable growth."
                    />
                    <div className="services-grid__loading">
                        <Loader2 className="services-grid__loading-icon" size={48} />
                        <p>Loading services...</p>
                    </div>
                </div>
            </section>
        );
    }

    // Error State
    if (error) {
        return (
            <section className="services-grid section-lg">
                <div className="container">
                    <SectionTitle
                        subtitle="Our Services"
                        title="Complete Growth Solutions"
                    />
                    <div className="services-grid__error">
                        <AlertCircle size={48} />
                        <p>{error}</p>
                    </div>
                </div>
            </section>
        );
    }

    // Empty State
    if (services.length === 0) {
        return (
            <section className="services-grid section-lg">
                <div className="container">
                    <SectionTitle
                        subtitle="Our Services"
                        title="Complete Growth Solutions"
                    />
                    <div className="services-grid__empty">
                        <p>Our service offerings are being updated. Please check back soon.</p>
                    </div>
                </div>
            </section>
        );
    }

    // Services Grid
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
                        const IconComponent = getIconComponent(service.iconName);

                        return (
                            <motion.div key={service._id} variants={itemVariants}>
                                <Link
                                    to={`/services/${service.slug}`}
                                    className="service-card"
                                >
                                    {service.imageUrl ? (
                                        <div className="service-card__image">
                                            <img
                                                src={service.imageUrl}
                                                alt={service.imageAlt || service.title}
                                            />
                                        </div>
                                    ) : (
                                        <div className="service-card__icon">
                                            <IconComponent size={40} />
                                        </div>
                                    )}

                                    <h3 className="service-card__title">{service.title}</h3>
                                    <p className="service-card__description">
                                        {service.shortDescription}
                                    </p>

                                    <div className="service-card__cta">
                                        {service.ctaText || 'Explore Service'}{' '}
                                        <ArrowRight size={18} className="service-card__arrow" />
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
