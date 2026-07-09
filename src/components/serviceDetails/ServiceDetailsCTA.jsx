import { motion } from 'framer-motion';
import Button from '../ui/Button';
import './ServiceDetailsCTA.css';

const ServiceDetailsCTA = ({ ctaText }) => {
    const defaultTitle = 'Ready to Turn This Into Business Growth?';
    const defaultText = 'Book a strategy call and discover how this service fits into your complete growth system.';

    return (
        <section className="service-details-cta section-lg">
            <div className="container">
                <motion.div
                    className="service-details-cta__content"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-100px' }}
                    transition={{ duration: 0.6 }}
                >
                    <h2 className="service-details-cta__title">
                        {ctaText || defaultTitle}
                    </h2>
                    <p className="service-details-cta__text">{defaultText}</p>

                    <div className="service-details-cta__button">
                        <Button to="/contact" size="large">
                            Book a Strategy Call
                        </Button>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default ServiceDetailsCTA;
