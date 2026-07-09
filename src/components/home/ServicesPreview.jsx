import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Loader2 } from 'lucide-react';
import { client } from '../../lib/sanity/client';
import { featuredServicesQuery } from '../../lib/sanity/queries';
import { getIconComponent } from '../../lib/sanity/iconMap';
import SectionTitle from '../ui/SectionTitle';
import Button from '../ui/Button';
import './ServicesPreview.css';

const ServicesPreview = () => {
    const [services, setServices] = useState([]);
    const [loading, setLoading] = useState(true);

    // Fallback services if CMS is not configured or returns no data
    const fallbackServices = [
        {
            _id: '1',
            title: 'Content Strategy & Scripting',
            slug: 'content-strategy',
            shortDescription: 'Strategic content planning that positions you as the authority in your industry.',
            iconName: 'FileText',
        },
        {
            _id: '2',
            title: 'Video Production',
            slug: 'video-production',
            shortDescription: 'Professional shoots that capture your brand story and engage your audience.',
            iconName: 'Video',
        },
        {
            _id: '3',
            title: 'High-Impact Editing',
            slug: 'video-editing',
            shortDescription: 'Compelling video edits designed to stop the scroll and drive conversions.',
            iconName: 'Scissors',
        },
        {
            _id: '4',
            title: 'Social Media Management',
            slug: 'social-media-management',
            shortDescription: 'Complete account management with daily stories, posts, and engagement.',
            iconName: 'Share2',
        },
        {
            _id: '5',
            title: 'DM Automation',
            slug: 'dm-automation',
            shortDescription: 'Scale conversations without losing the personal touch that builds trust.',
            iconName: 'MessageCircle',
        },
        {
            _id: '6',
            title: 'Performance Marketing',
            slug: 'performance-marketing',
            shortDescription: 'Data-driven paid strategies that amplify your reach and maximize ROI.',
            iconName: 'TrendingUp',
        },
    ];

    useEffect(() => {
        const fetchServices = async () => {
            try {
                setLoading(true);
                const data = await client.fetch(featuredServicesQuery);
                if (data && data.length > 0) {
                    setServices(data);
                } else {
                    setServices(fallbackServices);
                }
            } catch (err) {
                console.warn('Using fallback services:', err.message);
                setServices(fallbackServices);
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

    if (loading) {
        return (
            <section className="services-preview section-lg">
                <div className="container">
                    <SectionTitle
                        subtitle="Our Services"
                        title="Everything You Need to Scale"
                        description="A complete suite of services designed to build authority, establish trust, and drive aggressive sales growth."
                    />
                    <div className="services-preview__loading">
                        <Loader2 className="services-preview__loading-icon" size={48} />
                    </div>
                </div>
            </section>
        );
    }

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
