import { motion } from 'framer-motion';
import { getIconComponent } from '../../lib/sanity/iconMap';
import Button from '../ui/Button';
import './ServiceHero.css';

const ServiceHero = ({ service, imageUrl }) => {
    const IconComponent = getIconComponent(service.iconName);

    return (
        <section className="service-hero section-lg">
            <div className="container">
                <motion.div
                    className="service-hero__content"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                >
                    <div className="service-hero__text">
                        <span className="service-hero__label">Service</span>
                        <h1 className="service-hero__title">{service.title}</h1>
                        {service.heroHeadline && (
                            <p className="service-hero__headline">{service.heroHeadline}</p>
                        )}
                        <p className="service-hero__description">{service.shortDescription}</p>

                        <div className="service-hero__ctas">
                            <Button to="/contact" variant="primary" size="large">
                                Book a Strategy Call
                            </Button>
                            <Button to="/services" variant="outline" size="large">
                                Explore All Services
                            </Button>
                        </div>
                    </div>

                    <div className="service-hero__visual">
                        {imageUrl ? (
                            <motion.div
                                className="service-hero__image"
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ duration: 0.6, delay: 0.2 }}
                            >
                                <img
                                    src={imageUrl}
                                    alt={service.imageAlt || service.title}
                                    loading="eager"
                                />
                            </motion.div>
                        ) : (
                            <motion.div
                                className="service-hero__icon"
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ duration: 0.6, delay: 0.2 }}
                            >
                                <IconComponent size={120} strokeWidth={1.5} />
                            </motion.div>
                        )}
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default ServiceHero;
