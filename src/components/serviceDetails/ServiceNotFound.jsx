import { motion } from 'framer-motion';
import { AlertCircle } from 'lucide-react';
import Button from '../ui/Button';
import './ServiceNotFound.css';

const ServiceNotFound = () => {
    return (
        <motion.div
            className="service-not-found"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
        >
            <div className="container">
                <div className="service-not-found__content">
                    <AlertCircle className="service-not-found__icon" size={80} />
                    <h1 className="service-not-found__title">Service Not Found</h1>
                    <p className="service-not-found__text">
                        The service you're looking for doesn't exist or is no longer available.
                        Explore our complete range of services or get in touch to discuss your needs.
                    </p>
                    <div className="service-not-found__ctas">
                        <Button to="/services" variant="primary" size="large">
                            View All Services
                        </Button>
                        <Button to="/contact" variant="outline" size="large">
                            Book a Strategy Call
                        </Button>
                    </div>
                </div>
            </div>
        </motion.div>
    );
};

export default ServiceNotFound;
